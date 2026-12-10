/* Shared per-book records. Keep v1 keys stable; accept v1, v2 and v3 backups. */
(() => {
  'use strict';
  /* Local reader records. Kept dependency-free for standalone HTML exports. */
  function createReaderStore(catalogue, options = {}) {
    const bookId = options.bookId;
    if (typeof bookId !== 'string' || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(bookId)) throw new Error('书籍标识无效。');
    const bookTitle = typeof options.title === 'string' ? options.title : '当前书籍';
    const key = bookId + ':reader:v1';
    const maxBackupBytes = 8 * 1024 * 1024;
    const maxAnnotations = 2000;
    const maxBookmarks = 2000;
    const now = typeof options.now === 'function' ? options.now : Date.now;
    const defaults = { theme: 'light', fontSize: 'default', lineHeight: 'default', fontFamily: 'serif', width: 'normal' };
    const preferenceChoices = {
      theme: ['light', 'paper', 'dark', 'system'],
      fontSize: ['default', '18', '20', '22'],
      lineHeight: ['default', 'compact', 'relaxed'],
      fontFamily: ['serif', 'sans'],
      width: ['normal', 'narrow', 'wide']
    };
    const chapterMap = new Map();
    const bookmarkIds = new Set();
    const forbidden = new Set(['__proto__', 'prototype', 'constructor']);
    catalogue.forEach(chapter => {
      if (!chapter || typeof chapter.id !== 'string' || forbidden.has(chapter.id) || chapterMap.has(chapter.id)) {
        throw new Error('书籍目录标识无效。');
      }
      const sections = new Map(chapter.sections.map(section => [section.id, section.title]));
      chapterMap.set(chapter.id, { ...chapter, sections });
      sections.forEach((_, sectionId) => bookmarkIds.add(chapter.id + ':' + sectionId));
    });
    let storage = null;
    let readError = '';
    let writeError = '';
    let mergeError = '';
    let corrupt = false;
    let lastRaw = null;
    const copy = value => JSON.parse(JSON.stringify(value));
    const study = globalThis.ReaderStudy.create({ now, location, fields, plain, time, fail, limitError });
    const emptyState = () => ({
      bookId, schemaVersion: 3, preferences: { ...defaults }, preferencesUpdatedAt: 0,
      progress: {}, lastRead: null, readState: {}, bookmarks: [], lastExportAt: 0,
      progressClearedAt: 0, bookmarksClearedAt: 0, deletedBookmarks: {},
      annotations: [], annotationsClearedAt: 0, deletedAnnotations: {}, ...study.empty()
    });
    let state = emptyState();

    function fail(message) { throw new Error(message); }
    function limitError(message) {
      const error = new Error(message);
      error.code = 'READER_RECORD_LIMIT';
      throw error;
    }
    function byteLength(text) { return new TextEncoder().encode(text).length; }
    function checkCapacity(data) {
      study.checkCapacity(data);
      if (data.bookmarks.length > maxBookmarks) limitError('合并后的书签超过 2000 条，未保存本次更改。请先导出备份并整理书签。');
      if (data.annotations.length > maxAnnotations) limitError('合并后的划线与笔记超过 2000 条，未保存本次更改。请先导出备份并整理笔记。');
      if (Object.keys(data.deletedBookmarks).length > maxBookmarks) limitError('合并后的书签删除记录超过 2000 条，未保存本次更改。请先导出备份，再清空本书书签记录。');
      if (Object.keys(data.deletedAnnotations).length > 20000) limitError('合并后的笔记删除记录超过 20000 条，未保存本次更改。请先导出备份，再清空本书笔记记录。');
      // Match the exact download format, including UTF-8 bytes and indentation.
      // Reserve a full timestamp so a later export is still importable.
      const backup = {...data, exportedAt: Number.MAX_SAFE_INTEGER};
      if (byteLength(JSON.stringify(backup, null, 2)) > maxBackupBytes) limitError('阅读记录导出后将超过 8 MB，未保存本次更改。请先导出备份并整理笔记后重试。');
    }
    function plain(value, label) {
      if (!value || typeof value !== 'object' || Array.isArray(value)
          || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) fail(label + '格式不正确。');
      if (Object.keys(value).some(name => forbidden.has(name))) fail('备份含有不允许的字段。');
      return value;
    }
    function fields(value, allowed, label) {
      plain(value, label);
      if (Object.keys(value).some(name => !allowed.includes(name))) fail(label + '含有无法识别的字段。');
    }
    function time(value, label) {
      if (!Number.isSafeInteger(value) || value < 0 || value > Math.max(0, now()) + 86400000) fail(label + '时间无效。');
      return value;
    }
    function number(value, min, max, label) {
      if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) fail(label + '超出范围。');
      return value;
    }
    function location(chapterId, sectionId) {
      const chapter = chapterMap.get(chapterId);
      if (!chapter || typeof sectionId !== 'string' || !chapter.sections.has(sectionId)) fail('备份中的章节或小节不属于当前书籍版本。');
      return chapter;
    }
    function title(value) {
      if (typeof value !== 'string') fail('书签名称格式不正确。');
      const clean = value.trim();
      if (!clean || Array.from(clean).length > 200) fail('书签名称需为 1–200 个字符。');
      return clean;
    }
    function progressRecord(chapterId, value) {
      fields(value, ['sectionId', 'sectionFraction', 'percent', 'updatedAt'], '阅读进度');
      location(chapterId, value.sectionId);
      return {
        sectionId: value.sectionId,
        sectionFraction: number(value.sectionFraction, 0, 1, '小节位置'),
        percent: number(value.percent, 0, 100, '阅读百分比'),
        updatedAt: time(value.updatedAt, '阅读进度')
      };
    }
    function bookmarkRecord(value) {
      fields(value, ['id', 'chapterId', 'sectionId', 'title', 'createdAt', 'updatedAt'], '书签');
      location(value.chapterId, value.sectionId);
      const id = value.chapterId + ':' + value.sectionId;
      if (value.id !== id) fail('书签标识与章节位置不一致。');
      const createdAt = time(value.createdAt, '书签创建');
      const updatedAt = time(value.updatedAt, '书签修改');
      if (updatedAt < createdAt) fail('书签修改时间早于创建时间。');
      return { id, chapterId: value.chapterId, sectionId: value.sectionId, title: title(value.title), createdAt, updatedAt };
    }
    function annotationId(value) {
      if (typeof value !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,99}$/.test(value) || forbidden.has(value)) fail('笔记标识无效。');
      return value;
    }
    function annotationContent(value) {
      location(value.chapterId, value.sectionId);
      if (typeof value.quote !== 'string' || value.quote.length > 4000) fail('划线内容最多 4000 个字符。');
      if (typeof value.note !== 'string' || value.note.length > 10000) fail('笔记内容最多 10000 个字符。');
      if (!value.quote.trim() && !value.note.trim()) fail('请先选中文字或输入笔记。');
      if (!['yellow', 'green', 'blue', 'pink'].includes(value.color)) fail('划线颜色无效。');
      let locator = null;
      if (value.locator !== null) {
        fields(value.locator, ['start', 'end', 'prefix', 'suffix'], '划线位置');
        const {start, end, prefix, suffix} = value.locator;
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end <= start || end > 10000000) fail('划线位置无效。');
        if (typeof prefix !== 'string' || typeof suffix !== 'string' || prefix.length > 80 || suffix.length > 80) fail('划线上下文无效。');
        if (!value.quote || end - start !== value.quote.length) fail('划线长度与位置不一致。');
        locator = {start, end, prefix, suffix};
      } else if (value.quote) fail('划线缺少定位信息。');
      return {chapterId: value.chapterId, sectionId: value.sectionId, quote: value.quote, note: value.note, color: value.color, locator};
    }
    function annotationRecord(value) {
      fields(value, ['id', 'chapterId', 'sectionId', 'quote', 'note', 'locator', 'color', 'createdAt', 'updatedAt'], '笔记');
      const createdAt = time(value.createdAt, '笔记创建');
      const updatedAt = time(value.updatedAt, '笔记修改');
      if (updatedAt < createdAt) fail('笔记修改时间早于创建时间。');
      return {id: annotationId(value.id), ...annotationContent(value), createdAt, updatedAt};
    }
    function newestProgress(data) {
      let latest = null;
      Object.keys(data.progress).forEach(chapterId => {
        const item = data.progress[chapterId];
        if (!latest || item.updatedAt > latest.updatedAt) latest = { chapterId, ...item };
      });
      return latest;
    }
    function validate(input) {
      let raw = input;
      if (typeof input === 'string') {
        if (input.length > maxBackupBytes || byteLength(input) > maxBackupBytes) limitError('备份文件超过 8 MB，请选择本网站导出的阅读记录。');
        try { raw = JSON.parse(input); } catch (_) { fail('无法读取备份，请选择有效的 JSON 文件。'); }
      }
      fields(raw, ['bookId', 'schemaVersion', 'preferences', 'preferencesUpdatedAt', 'progress', 'lastRead', 'readState', 'bookmarks', 'lastExportAt', 'progressClearedAt', 'bookmarksClearedAt', 'deletedBookmarks', 'annotations', 'annotationsClearedAt', 'deletedAnnotations', 'exportedAt', ...study.fields], '备份');
      if (raw.bookId !== bookId) fail('这份备份不属于《' + bookTitle + '》。');
      if (![1, 2, 3].includes(raw.schemaVersion)) fail('暂不支持这份备份的数据版本。');
      const data = emptyState();
      fields(raw.preferences, Object.keys(defaults), '阅读设置');
      Object.keys(defaults).forEach(name => {
        // Original v1 backups predate themes. Missing theme keeps their white page.
        const value = name === 'theme' && raw.preferences[name] === undefined ? defaults.theme : raw.preferences[name];
        if (!preferenceChoices[name].includes(value)) fail('阅读设置选项无效。');
        data.preferences[name] = value;
      });
      data.preferencesUpdatedAt = time(raw.preferencesUpdatedAt, '阅读设置');
      data.lastExportAt = time(raw.lastExportAt, '备份');
      data.progressClearedAt = time(raw.progressClearedAt === undefined ? 0 : raw.progressClearedAt, '阅读记录清除');
      data.bookmarksClearedAt = time(raw.bookmarksClearedAt === undefined ? 0 : raw.bookmarksClearedAt, '书签清除');
      data.annotationsClearedAt = time(raw.annotationsClearedAt === undefined ? 0 : raw.annotationsClearedAt, '笔记清除');
      if (raw.exportedAt !== undefined) time(raw.exportedAt, '导出');
      plain(raw.progress, '阅读进度');
      Object.keys(raw.progress).forEach(chapterId => {
        data.progress[chapterId] = progressRecord(chapterId, raw.progress[chapterId]);
      });
      plain(raw.readState, '已读状态');
      Object.keys(raw.readState).forEach(chapterId => {
        if (!chapterMap.has(chapterId)) fail('备份中包含未知章节。');
        const value = raw.readState[chapterId];
        fields(value, ['completed', 'updatedAt'], '已读状态');
        if (typeof value.completed !== 'boolean') fail('已读状态格式不正确。');
        data.readState[chapterId] = { completed: value.completed, updatedAt: time(value.updatedAt, '已读状态') };
      });
      if (!Array.isArray(raw.bookmarks) || raw.bookmarks.length > maxBookmarks) fail('书签列表无效或超过 2000 条。');
      const unique = new Map();
      raw.bookmarks.forEach(value => {
        const item = bookmarkRecord(value);
        const existing = unique.get(item.id);
        if (!existing || item.updatedAt > existing.updatedAt) unique.set(item.id, item);
      });
      data.bookmarks = Array.from(unique.values());
      const deleted = raw.deletedBookmarks === undefined ? {} : raw.deletedBookmarks;
      plain(deleted, '书签删除记录');
      if (Object.keys(deleted).length > maxBookmarks) fail('书签删除记录过多。');
      Object.keys(deleted).forEach(id => {
        if (!bookmarkIds.has(id)) fail('书签删除记录含有未知位置。');
        data.deletedBookmarks[id] = time(deleted[id], '书签删除');
      });
      const annotations = raw.annotations === undefined ? [] : raw.annotations;
      if (!Array.isArray(annotations) || annotations.length > maxAnnotations) fail('笔记列表无效或超过 2000 条。');
      const uniqueAnnotations = new Map();
      annotations.forEach(value => {
        const item = annotationRecord(value);
        const existing = uniqueAnnotations.get(item.id);
        if (!existing || item.updatedAt > existing.updatedAt) uniqueAnnotations.set(item.id, item);
      });
      data.annotations = Array.from(uniqueAnnotations.values());
      const deletedAnnotations = raw.deletedAnnotations === undefined ? {} : raw.deletedAnnotations;
      plain(deletedAnnotations, '笔记删除记录');
      if (Object.keys(deletedAnnotations).length > 20000) fail('笔记删除记录过多。');
      Object.keys(deletedAnnotations).forEach(id => {
        annotationId(id);
        data.deletedAnnotations[id] = time(deletedAnnotations[id], '笔记删除');
      });
      if (raw.lastRead !== null) {
        fields(raw.lastRead, ['chapterId', 'sectionId', 'sectionFraction', 'percent', 'updatedAt'], '最近阅读');
        const { chapterId, ...record } = raw.lastRead;
        progressRecord(chapterId, record);
      }
      Object.assign(data, study.validate(raw));
      return mergeStates(emptyState(), data);
    }
    function mergeStates(left, right) {
      const data = emptyState();
      const pref = right.preferencesUpdatedAt > left.preferencesUpdatedAt ? right : left;
      data.preferences = { ...pref.preferences };
      data.preferencesUpdatedAt = pref.preferencesUpdatedAt;
      data.progressClearedAt = Math.max(left.progressClearedAt, right.progressClearedAt);
      data.bookmarksClearedAt = Math.max(left.bookmarksClearedAt, right.bookmarksClearedAt);
      data.annotationsClearedAt = Math.max(left.annotationsClearedAt, right.annotationsClearedAt);
      data.lastExportAt = Math.max(left.lastExportAt, right.lastExportAt);
      ['progress', 'readState'].forEach(name => {
        [left, right].forEach(source => Object.keys(source[name]).forEach(id => {
          const value = source[name][id];
          const previous = data[name][id];
          if (value.updatedAt > data.progressClearedAt && (!previous || value.updatedAt > previous.updatedAt)) data[name][id] = { ...value };
        }));
      });
      [left, right].forEach(source => Object.keys(source.deletedBookmarks).forEach(id => {
        data.deletedBookmarks[id] = Math.max(data.deletedBookmarks[id] || 0, source.deletedBookmarks[id]);
      }));
      const bookmarks = new Map();
      [left, right].forEach(source => source.bookmarks.forEach(item => {
        const previous = bookmarks.get(item.id);
        if (item.updatedAt > Math.max(data.bookmarksClearedAt, data.deletedBookmarks[item.id] || 0)
            && (!previous || item.updatedAt > previous.updatedAt)) bookmarks.set(item.id, { ...item });
      }));
      data.bookmarks = Array.from(bookmarks.values()).sort((a, b) => b.createdAt - a.createdAt || a.id.localeCompare(b.id));
      [left, right].forEach(source => Object.keys(source.deletedAnnotations).forEach(id => {
        data.deletedAnnotations[id] = Math.max(data.deletedAnnotations[id] || 0, source.deletedAnnotations[id]);
      }));
      const annotations = new Map();
      [left, right].forEach(source => source.annotations.forEach(item => {
        const previous = annotations.get(item.id);
        if (item.updatedAt > Math.max(data.annotationsClearedAt, data.deletedAnnotations[item.id] || 0)
            && (!previous || item.updatedAt > previous.updatedAt)) annotations.set(item.id, copy(item));
      }));
      data.annotations = Array.from(annotations.values()).sort((a, b) => b.updatedAt - a.updatedAt || a.id.localeCompare(b.id));
      Object.assign(data, study.merge(left, right));
      data.lastRead = newestProgress(data);
      checkCapacity(data);
      return data;
    }
    function stamp() {
      const times = [state.preferencesUpdatedAt, state.progressClearedAt, state.bookmarksClearedAt, state.lastExportAt,
        ...Object.values(state.progress).map(item => item.updatedAt), ...Object.values(state.readState).map(item => item.updatedAt),
        ...state.bookmarks.map(item => item.updatedAt), ...Object.values(state.deletedBookmarks),
        state.annotationsClearedAt, ...state.annotations.map(item => item.updatedAt), ...Object.values(state.deletedAnnotations), ...study.timestamps(state)];
      return Math.max(Math.floor(now()), times.reduce((maximum, value) => Math.max(maximum, value), 0) + 1);
    }
    function status() {
      if (corrupt) return { persistent: false, corrupt: true, message: '原有阅读记录无法读取，已保留原数据。当前更改仅在本次页面中有效；可导入有效备份恢复。' };
      return { persistent: Boolean(storage && !readError && !writeError && !mergeError), corrupt: false, message: mergeError || writeError || readError || (storage ? '' : '浏览器暂不允许保存阅读记录，当前更改仅在本次页面中有效。') };
    }
    function pull() {
      if (!storage) return false;
      try {
        const raw = storage.getItem(key);
        if (raw === null) {
          if (lastRaw !== null && !readError && !writeError) state = emptyState();
          lastRaw = null;
          corrupt = false;
          readError = '';
          mergeError = '';
          return true;
        }
        if (typeof raw !== 'string') throw new Error('invalid storage response');
        let remote;
        try { remote = validate(raw); } catch (_) {
          corrupt = true;
          mergeError = '';
          lastRaw = raw;
          return false;
        }
        let merged;
        try { merged = mergeStates(state, remote); } catch (error) {
          if (error.code !== 'READER_RECORD_LIMIT') throw error;
          mergeError = '其他页面的记录暂时无法合并。' + error.message + '可先导出本页记录，再刷新页面整理。';
          lastRaw = raw;
          corrupt = false;
          readError = '';
          return false;
        }
        state = merged;
        lastRaw = raw;
        corrupt = false;
        readError = '';
        mergeError = '';
        return true;
      } catch (_) {
        readError = '无法读取浏览器中的阅读记录，当前更改仅在本次页面中有效。';
        return false;
      }
    }
    function persist(allowRepair = false) {
      if (!storage || readError || mergeError || corrupt && !allowRepair) return false;
      try {
        const raw = JSON.stringify(state);
        storage.setItem(key, raw);
        lastRaw = raw;
        readError = '';
        writeError = '';
        corrupt = false;
        return true;
      } catch (_) {
        writeError = '未能保存到浏览器。请导出备份；当前更改仍保留在本次页面中。';
        return false;
      }
    }
    function change(action, allowRepair = false) {
      const previous = copy(state);
      let result;
      try {
        pull();
        if (mergeError) limitError(mergeError);
        result = action(stamp()) || {};
        state.lastRead = newestProgress(state);
        checkCapacity(state);
      } catch (error) {
        // Neither a rejected import nor a rejected local edit may partially
        // modify the in-memory records, or the next ordinary save could leak it.
        state = previous;
        throw error;
      }
      const saved = persist(allowRepair);
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') window.dispatchEvent(new CustomEvent('reader:state-changed', {detail: {bookId}}));
      return { ...result, saved, message: status().message };
    }
    try {
      storage = Object.prototype.hasOwnProperty.call(options, 'storage') ? options.storage : window.localStorage;
      if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') storage = null;
    } catch (_) {
      readError = '浏览器暂不允许保存阅读记录，当前更改仅在本次页面中有效。';
    }
    pull();

    return {
      ...study.methods(() => state, change),
      key,
      snapshot: () => copy(state),
      status,
      refresh() {
        const before = JSON.stringify(state);
        pull();
        return { changed: before !== JSON.stringify(state), ...status() };
      },
      saveProgress(chapterId, value) {
        location(chapterId, value.sectionId);
        number(value.sectionFraction, 0, 1, '小节位置');
        number(value.percent, 0, 100, '阅读百分比');
        try {
          return change(updatedAt => { state.progress[chapterId] = { sectionId: value.sectionId, sectionFraction: value.sectionFraction, percent: value.percent, updatedAt }; });
        } catch (error) {
          if (error.code !== 'READER_RECORD_LIMIT') throw error;
          return {saved: false, message: error.message};
        }
      },
      setRead(chapterId, completed) {
        if (!chapterMap.has(chapterId) || typeof completed !== 'boolean') fail('已读状态无效。');
        return change(updatedAt => { state.readState[chapterId] = { completed, updatedAt }; });
      },
      setPreferences(patch) {
        fields(patch, Object.keys(defaults), '阅读设置');
        Object.keys(patch).forEach(name => { if (!preferenceChoices[name].includes(patch[name])) fail('阅读设置选项无效。'); });
        return change(updatedAt => { state.preferences = { ...state.preferences, ...patch }; state.preferencesUpdatedAt = updatedAt; });
      },
      resetPreferences() { return this.setPreferences(defaults); },
      addBookmark(chapterId, sectionId, name) {
        const chapter = location(chapterId, sectionId);
        const label = title(name === undefined ? chapter.sections.get(sectionId) : name);
        return change(updatedAt => {
          const id = chapterId + ':' + sectionId;
          const existing = state.bookmarks.find(item => item.id === id);
          if (existing) return { duplicate: true, id, bookmark: copy(existing) };
          if (state.bookmarks.length >= maxBookmarks) fail('书签已达到 2000 条，请先整理或导出。');
          const bookmark = { id, chapterId, sectionId, title: label, createdAt: updatedAt, updatedAt };
          state.bookmarks.unshift(bookmark);
          delete state.deletedBookmarks[id];
          return { duplicate: false, id, bookmark: copy(bookmark) };
        });
      },
      renameBookmark(id, name) {
        const label = title(name);
        return change(updatedAt => {
          const bookmark = state.bookmarks.find(item => item.id === id);
          if (!bookmark) fail('这条书签已不存在。');
          bookmark.title = label;
          bookmark.updatedAt = updatedAt;
          return { bookmark: copy(bookmark) };
        });
      },
      removeBookmark(id) {
        if (!bookmarkIds.has(id)) fail('书签位置无效。');
        return change(updatedAt => {
          const bookmark = state.bookmarks.find(item => item.id === id);
          state.bookmarks = state.bookmarks.filter(item => item.id !== id);
          state.deletedBookmarks[id] = updatedAt;
          return { bookmark: bookmark ? copy(bookmark) : null };
        });
      },
      restoreBookmark(value) {
        const record = bookmarkRecord(value);
        return change(updatedAt => {
          const existing = state.bookmarks.find(item => item.id === record.id);
          if (existing) return { bookmark: copy(existing) };
          const bookmark = { ...record, updatedAt };
          state.bookmarks.unshift(bookmark);
          delete state.deletedBookmarks[bookmark.id];
          return { bookmark: copy(bookmark) };
        });
      },
      clearProgress() {
        return change(updatedAt => { state.progress = {}; state.readState = {}; state.lastRead = null; state.progressClearedAt = updatedAt; });
      },
      clearBookmarks() {
        return change(updatedAt => { state.bookmarks = []; state.deletedBookmarks = {}; state.bookmarksClearedAt = updatedAt; });
      },
      upsertAnnotation(value) {
        fields(value, ['id', 'chapterId', 'sectionId', 'quote', 'note', 'locator', 'color', 'createdAt', 'updatedAt'], '笔记');
        const content = annotationContent({quote: '', note: '', locator: null, color: 'yellow', ...value});
        const id = value.id === undefined ? 'n-' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)) : annotationId(value.id);
        return change(updatedAt => {
          const previous = state.annotations.find(item => item.id === id);
          if (value.id && !previous) fail('这条笔记已不存在，请重新添加。');
          if (previous && value.updatedAt !== undefined && time(value.updatedAt, '笔记修改') !== previous.updatedAt) fail('这条笔记已在其他页面更新。请先复制要保留的文字，再取消编辑，查看最新内容后修改。');
          if (!previous && state.annotations.length >= maxAnnotations) fail('笔记已达到 2000 条，请先整理或导出。');
          const annotation = {id, ...content, createdAt: previous ? previous.createdAt : updatedAt, updatedAt};
          state.annotations = state.annotations.filter(item => item.id !== id);
          state.annotations.unshift(annotation);
          delete state.deletedAnnotations[id];
          return {annotation: copy(annotation)};
        });
      },
      removeAnnotation(id) {
        annotationId(id);
        return change(updatedAt => {
          const annotation = state.annotations.find(item => item.id === id);
          state.annotations = state.annotations.filter(item => item.id !== id);
          state.deletedAnnotations[id] = updatedAt;
          return {annotation: annotation ? copy(annotation) : null};
        });
      },
      restoreAnnotation(value) {
        const record = annotationRecord(value);
        return change(updatedAt => {
          const existing = state.annotations.find(item => item.id === record.id);
          if (existing) return { annotation: copy(existing) };
          if (state.annotations.length >= maxAnnotations) fail('笔记已达到 2000 条，请先整理或导出。');
          const annotation = {...record, updatedAt};
          state.annotations.unshift(annotation);
          delete state.deletedAnnotations[record.id];
          return {annotation: copy(annotation)};
        });
      },
      clearAnnotations() {
        return change(updatedAt => { state.annotations = []; state.deletedAnnotations = {}; state.annotationsClearedAt = updatedAt; });
      },
      exportData() {
        try { change(updatedAt => { state.lastExportAt = updatedAt; }); }
        catch (error) {
          // A full or conflicting store still needs a way to rescue this page's
          // existing records. The rejected timestamp update is not essential.
          if (error.code !== 'READER_RECORD_LIMIT') throw error;
        }
        checkCapacity(state);
        return { ...copy(state), exportedAt: Math.floor(now()) };
      },
      previewImport(input) {
        const data = validate(input);
        return { data: copy(data), summary: {
          bookmarks: data.bookmarks.length,
          annotations: data.annotations.length,
          reviews: data.reviewItems.length,
          practices: data.practiceItems.length,
          practiceLogs: data.practiceLogs.length,
          progress: Object.keys(data.progress).length,
          completed: Object.values(data.readState).filter(item => item.completed).length,
          settings: data.preferencesUpdatedAt > 0,
          exportedAt: typeof input === 'string' ? JSON.parse(input).exportedAt || 0 : input.exportedAt || 0
        } };
      },
      mergeImport(input) {
        const imported = validate(input);
        return change(() => {
          state = mergeStates(state, imported);
          return { bookmarks: state.bookmarks.length, annotations: state.annotations.length, reviews: state.reviewItems.length, practices: state.practiceItems.length, practiceLogs: state.practiceLogs.length, progress: Object.keys(state.progress).length };
        }, true);
      }
    };
  }

  globalThis.ReaderStore = Object.freeze({create: createReaderStore});
})();
