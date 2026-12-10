/* Review and practice records share the reader's transactional per-book store. */
(() => {
  'use strict';
  const names = ['reviewItems', 'reviewsClearedAt', 'deletedReviews', 'deletedReviewSources', 'practiceItems', 'practiceLogs', 'practicesClearedAt', 'deletedPractices', 'deletedPracticeLogs'];
  const deletionMaps = ['deletedReviews', 'deletedReviewSources', 'deletedPractices', 'deletedPracticeLogs'];
  const limits = { reviewItems: 2000, practiceItems: 1000, practiceLogs: 10000 };
  const forbidden = new Set(['__proto__', 'constructor', 'prototype']);
  const copy = value => JSON.parse(JSON.stringify(value));
  const empty = () => ({ reviewItems: [], reviewsClearedAt: 0, deletedReviews: {}, deletedReviewSources: {}, practiceItems: [], practiceLogs: [], practicesClearedAt: 0, deletedPractices: {}, deletedPracticeLogs: {} });
  function create({ now, location, fields, plain, time, fail, limitError }) {
    function id(value, label = '记录') {
      if (typeof value !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,99}$/.test(value) || forbidden.has(value)) fail(label + '标识无效。');
      return value;
    }
    function newId(prefix) {
      return prefix + '-' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.floor(now()).toString(36) + '-' + Math.random().toString(36).slice(2));
    }
    function text(value, max, label, required = false) {
      if (typeof value !== 'string' || value.length > max || required && !value.trim()) fail(label + (required ? '需为 1–' : '不能超过 ') + max + ' 个字符。');
      return value;
    }
    function localDate(offset = 0) {
      const date = new Date(now());
      date.setDate(date.getDate() + offset);
      return String(date.getFullYear()).padStart(4, '0') + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    }
    function date(value, label) {
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail(label + '日期无效。');
      const [year, month, day] = value.split('-').map(Number);
      const actual = new Date(year, month - 1, day, 12);
      if (year < 1900 || year > 2200 || actual.getFullYear() !== year || actual.getMonth() !== month - 1 || actual.getDate() !== day) fail(label + '日期无效。');
      return value;
    }
    function times(value, label) {
      const createdAt = time(value.createdAt, label + '创建');
      const updatedAt = time(value.updatedAt, label + '修改');
      if (updatedAt < createdAt) fail(label + '修改时间早于创建时间。');
      return { createdAt, updatedAt };
    }
    const reviewFields = ['id', 'chapterId', 'sectionId', 'source', 'sourceId', 'prompt', 'answer', 'quote', 'status', 'dueDate', 'reviewCount', 'lastReviewedAt', 'createdAt', 'updatedAt'];
    const practiceFields = ['id', 'chapterId', 'sectionId', 'title', 'description', 'status', 'createdAt', 'updatedAt'];
    const logFields = ['id', 'practiceId', 'date', 'note', 'rating', 'createdAt', 'updatedAt'];
    function reviewContent(value, recordId) {
      location(value.chapterId, value.sectionId);
      if (!['section', 'bookmark', 'annotation', 'manual'].includes(value.source)) fail('复习来源无效。');
      const sourceId = value.source === 'manual' && !value.sourceId ? recordId : value.sourceId;
      if (['section', 'bookmark'].includes(value.source)) {
        if (sourceId !== value.chapterId + ':' + value.sectionId) fail('复习来源与小节不一致。');
      } else id(sourceId, '复习来源');
      if (!['active', 'mastered'].includes(value.status)) fail('复习状态无效。');
      if (!Number.isSafeInteger(value.reviewCount) || value.reviewCount < 0 || value.reviewCount > 1000000) fail('复习次数无效。');
      return { chapterId: value.chapterId, sectionId: value.sectionId, source: value.source, sourceId,
        prompt: text(value.prompt, 300, '复习问题', true), answer: text(value.answer, 10000, '参考内容'), quote: text(value.quote, 4000, '原文摘录'),
        status: value.status, dueDate: date(value.dueDate, '下次复习'), reviewCount: value.reviewCount, lastReviewedAt: time(value.lastReviewedAt, '最近复习') };
    }
    function reviewRecord(value) {
      fields(value, reviewFields, '复习记录');
      const recordId = id(value.id, '复习');
      const record = { id: recordId, ...reviewContent(value, recordId), ...times(value, '复习') };
      if (record.lastReviewedAt > record.updatedAt) fail('最近复习时间不能晚于记录修改时间。');
      return record;
    }
    function practiceContent(value) {
      location(value.chapterId, value.sectionId);
      if (!['active', 'completed'].includes(value.status)) fail('练习状态无效。');
      return { chapterId: value.chapterId, sectionId: value.sectionId, title: text(value.title, 200, '练习目标', true), description: text(value.description, 4000, '练习说明'), status: value.status };
    }
    function practiceRecord(value) {
      fields(value, practiceFields, '练习目标');
      return { id: id(value.id, '练习'), ...practiceContent(value), ...times(value, '练习') };
    }
    function logContent(value) {
      if (!['none', 'difficult', 'okay', 'good'].includes(value.rating)) fail('练习自评选项无效。');
      return { practiceId: id(value.practiceId, '练习'), date: date(value.date, '练习'), note: text(value.note, 10000, '练习内容', true), rating: value.rating };
    }
    function logRecord(value) {
      fields(value, logFields, '练习记录');
      return { id: id(value.id, '练习记录'), ...logContent(value), ...times(value, '练习记录') };
    }
    function sourceKey(item) {
      return ['section', 'bookmark'].includes(item.source) ? 'section:' + item.sourceId : item.source + ':' + item.sourceId;
    }
    function sourceDeletionKey(value) {
      const separator = value.indexOf(':');
      if (separator < 1) fail('复习来源删除记录格式无效。');
      const source = value.slice(0, separator), sourceId = value.slice(separator + 1);
      if (source === 'section') {
        const sectionSeparator = sourceId.indexOf(':');
        if (sectionSeparator < 1) fail('复习来源删除记录格式无效。');
        location(sourceId.slice(0, sectionSeparator), sourceId.slice(sectionSeparator + 1));
      } else if (source === 'annotation' || source === 'manual') id(sourceId, '复习来源');
      else fail('复习来源删除记录格式无效。');
      return value;
    }
    function validate(raw) {
      const data = empty();
      for (const [key, read] of [['reviewItems', reviewRecord], ['practiceItems', practiceRecord], ['practiceLogs', logRecord]]) {
        const values = raw[key] === undefined ? [] : raw[key];
        if (!Array.isArray(values) || values.length > limits[key]) fail('复习或练习记录列表无效或超过数量上限。');
        const seen = new Map();
        values.forEach(value => {
          const item = read(value), prior = seen.get(item.id);
          if (!prior || item.updatedAt > prior.updatedAt) seen.set(item.id, item);
        });
        data[key] = Array.from(seen.values());
      }
      for (const key of ['reviewsClearedAt', 'practicesClearedAt']) data[key] = time(raw[key] === undefined ? 0 : raw[key], '复习练习清除');
      for (const key of deletionMaps) {
        const values = raw[key] === undefined ? {} : raw[key];
        plain(values, '复习练习删除记录');
        if (Object.keys(values).length > 20000) fail('复习或练习删除记录超过 20000 条。');
        Object.keys(values).forEach(recordId => { (key === 'deletedReviewSources' ? sourceDeletionKey : id)(recordId); data[key][recordId] = time(values[recordId], '删除'); });
      }
      const practices = new Set(data.practiceItems.map(item => item.id));
      if (data.practiceLogs.some(log => !practices.has(log.practiceId) && !data.deletedPractices[log.practiceId])) fail('练习记录缺少所属练习目标。');
      return data;
    }
    function merge(left, right) {
      const data = empty();
      data.reviewsClearedAt = Math.max(left.reviewsClearedAt, right.reviewsClearedAt);
      data.practicesClearedAt = Math.max(left.practicesClearedAt, right.practicesClearedAt);
      for (const name of deletionMaps) [left, right].forEach(source => {
        Object.keys(source[name]).forEach(key => { data[name][key] = Math.max(data[name][key] || 0, source[name][key]); });
      });
      for (const [name, deleted, cleared] of [['reviewItems', 'deletedReviews', 'reviewsClearedAt'], ['practiceItems', 'deletedPractices', 'practicesClearedAt'], ['practiceLogs', 'deletedPracticeLogs', 'practicesClearedAt']]) {
        const records = new Map();
        [left, right].forEach(source => source[name].forEach(item => {
          const previous = records.get(item.id);
          const parentDeletedAt = name === 'practiceLogs' ? data.deletedPractices[item.practiceId] || 0 : 0;
          const sourceDeletedAt = name === 'reviewItems' ? data.deletedReviewSources[sourceKey(item)] || 0 : 0;
          if (item.updatedAt > Math.max(data[cleared], data[deleted][item.id] || 0, parentDeletedAt, sourceDeletedAt)
              && (!previous || item.updatedAt > previous.updatedAt)) records.set(item.id, copy(item));
        }));
        data[name] = Array.from(records.values()).sort((a, b) => b.updatedAt - a.updatedAt || a.id.localeCompare(b.id));
      }
      // Concurrent additions of the same section/annotation remain one review.
      const sources = new Set();
      data.reviewItems = data.reviewItems.filter(item => {
        const key = sourceKey(item);
        if (sources.has(key)) { data.deletedReviews[item.id] = Math.max(data.deletedReviews[item.id] || 0, item.updatedAt); return false; }
        sources.add(key); return true;
      });
      const practices = new Set(data.practiceItems.map(item => item.id));
      data.practiceLogs = data.practiceLogs.filter(log => practices.has(log.practiceId));
      return data;
    }
    function checkCapacity(data) {
      for (const name of Object.keys(limits)) if (data[name].length > limits[name]) limitError('复习或练习记录合并后超过数量上限，已保留原记录。请先导出备份并整理。');
      for (const name of deletionMaps) if (Object.keys(data[name]).length > 20000) limitError('复习或练习删除记录超过 20000 条，已保留原记录。请先备份并整理。');
    }
    function timestamps(data) {
      return [data.reviewsClearedAt, data.practicesClearedAt,
        ...data.reviewItems.map(item => item.updatedAt), ...data.practiceItems.map(item => item.updatedAt), ...data.practiceLogs.map(item => item.updatedAt),
        ...deletionMaps.flatMap(name => Object.values(data[name]))];
    }
    function methods(getState, change) {
      return {
        upsertReview(value) {
          fields(value, reviewFields, '复习记录');
          const recordId = value.id === undefined ? newId('r') : id(value.id, '复习');
          return change(updatedAt => {
            const state = getState(), existing = state.reviewItems.find(item => item.id === recordId);
            if (value.id && !existing) fail('这条复习已不存在，请重新添加。');
            if (existing && value.updatedAt !== undefined && time(value.updatedAt, '复习修改') !== existing.updatedAt) fail('这条复习已在其他页面更新。请取消编辑，查看最新内容后再修改。');
            const content = reviewContent({ source: 'manual', sourceId: '', prompt: '', answer: '', quote: '', status: 'active', dueDate: localDate(), reviewCount: 0, lastReviewedAt: 0, ...existing, ...value }, recordId);
            const duplicate = state.reviewItems.find(item => item.id !== recordId && sourceKey(item) === sourceKey(content));
            if (duplicate) return { review: copy(duplicate), duplicate: true };
            const review = reviewRecord({ id: recordId, ...content, createdAt: existing ? existing.createdAt : updatedAt, updatedAt });
            state.reviewItems = state.reviewItems.filter(item => item.id !== recordId);
            state.reviewItems.unshift(review);
            return { review: copy(review), duplicate: false };
          });
        },
        scheduleReview(recordId, choice) {
          id(recordId, '复习'); fields(choice, ['days', 'mastered'], '复习安排');
          if (choice.days !== undefined && ![0, 1, 3, 7].includes(choice.days)) fail('请选择今天、明天、3 天后或 7 天后复习。');
          if (choice.mastered !== undefined && typeof choice.mastered !== 'boolean') fail('复习状态无效。');
          if (choice.days === undefined && choice.mastered !== true) fail('请选择下次复习时间。');
          return change(updatedAt => {
            const item = getState().reviewItems.find(review => review.id === recordId);
            if (!item) fail('这条复习已不存在。');
            item.status = choice.mastered ? 'mastered' : 'active';
            item.dueDate = localDate(choice.days || 0);
            if (choice.mastered || choice.days > 0) {
              if (item.reviewCount >= 1000000) fail('复习次数已达到上限。');
              item.reviewCount += 1; item.lastReviewedAt = updatedAt;
            }
            item.updatedAt = updatedAt;
            return { review: copy(item) };
          });
        },
        removeReview(recordId) {
          id(recordId, '复习');
          return change(updatedAt => {
            const state = getState(), review = state.reviewItems.find(item => item.id === recordId);
            state.reviewItems = state.reviewItems.filter(item => item.id !== recordId); state.deletedReviews[recordId] = updatedAt;
            // IDs can differ across independent additions of the same source.
            if (review) state.deletedReviewSources[sourceKey(review)] = updatedAt;
            return { review: review ? copy(review) : null };
          });
        },
        restoreReview(value) {
          const record = reviewRecord(value);
          return change(updatedAt => {
            const state = getState(), existing = state.reviewItems.find(item => item.id === record.id);
            if (existing) return { review: copy(existing) };
            const duplicate = state.reviewItems.find(item => sourceKey(item) === sourceKey(record));
            if (duplicate) return { review: copy(duplicate), duplicate: true };
            const review = reviewRecord({ ...record, updatedAt });
            state.reviewItems.unshift(review);
            // Retain the source tombstone; this explicit undo only restores one item.
            return { review: copy(review) };
          });
        },
        clearReviews() {
          return change(updatedAt => { const state = getState(); state.reviewItems = []; state.deletedReviews = {}; state.deletedReviewSources = {}; state.reviewsClearedAt = updatedAt; });
        },
        upsertPractice(value) {
          fields(value, practiceFields, '练习目标');
          const recordId = value.id === undefined ? newId('p') : id(value.id, '练习');
          return change(updatedAt => {
            const state = getState(), existing = state.practiceItems.find(item => item.id === recordId);
            if (value.id && !existing) fail('这个练习已不存在，请重新创建。');
            if (existing && value.updatedAt !== undefined && time(value.updatedAt, '练习修改') !== existing.updatedAt) fail('这个练习已在其他页面更新。请取消编辑，查看最新内容后再修改。');
            const practice = practiceRecord({ id: recordId, ...practiceContent({ description: '', status: 'active', ...existing, ...value }), createdAt: existing ? existing.createdAt : updatedAt, updatedAt });
            state.practiceItems = state.practiceItems.filter(item => item.id !== recordId); state.practiceItems.unshift(practice);
            return { practice: copy(practice) };
          });
        },
        setPracticeCompleted(recordId, completed) {
          id(recordId, '练习'); if (typeof completed !== 'boolean') fail('练习完成状态无效。');
          return change(updatedAt => {
            const practice = getState().practiceItems.find(item => item.id === recordId);
            if (!practice) fail('这个练习已不存在。');
            practice.status = completed ? 'completed' : 'active'; practice.updatedAt = updatedAt;
            return { practice: copy(practice) };
          });
        },
        removePractice(recordId) {
          id(recordId, '练习');
          return change(updatedAt => {
            const state = getState(), practice = state.practiceItems.find(item => item.id === recordId), logs = state.practiceLogs.filter(item => item.practiceId === recordId);
            state.practiceItems = state.practiceItems.filter(item => item.id !== recordId); state.deletedPractices[recordId] = updatedAt;
            state.practiceLogs = state.practiceLogs.filter(item => item.practiceId !== recordId);
            logs.forEach(log => { state.deletedPracticeLogs[log.id] = updatedAt; });
            return { practice: practice ? copy(practice) : null, logs: copy(logs) };
          });
        },
        restorePractice(value) {
          fields(value, ['practice', 'logs'], '恢复练习');
          const record = practiceRecord(value.practice);
          if (!Array.isArray(value.logs) || value.logs.length > limits.practiceLogs) fail('练习记录列表无效。');
          const restoredLogs = value.logs.map(logRecord);
          if (restoredLogs.some(log => log.practiceId !== record.id)) fail('练习记录与目标不一致。');
          return change(updatedAt => {
            const state = getState(), existing = state.practiceItems.find(item => item.id === record.id);
            const practice = existing || practiceRecord({ ...record, updatedAt });
            if (!existing) state.practiceItems.unshift(practice);
            const currentLogs = new Map(state.practiceLogs.map(log => [log.id, log]));
            restoredLogs.forEach(record => {
              if (currentLogs.has(record.id)) return;
              // An old target-level undo must not undo a later individual log deletion.
              if (existing && (state.deletedPracticeLogs[record.id] || 0) > (state.deletedPractices[practice.id] || 0)) return;
              const log = logRecord({ ...record, updatedAt });
              state.practiceLogs.push(log); currentLogs.set(log.id, log);
            });
            // Keep the parent tombstone so older, previously unseen logs cannot return.
            return { practice: copy(practice), logs: copy(state.practiceLogs.filter(log => log.practiceId === practice.id)) };
          });
        },
        upsertPracticeLog(value) {
          fields(value, logFields, '练习记录');
          const recordId = value.id === undefined ? newId('l') : id(value.id, '练习记录');
          return change(updatedAt => {
            const state = getState(), existing = state.practiceLogs.find(item => item.id === recordId);
            if (value.id && !existing) fail('这条练习记录已不存在，请重新记录。');
            if (existing && value.updatedAt !== undefined && time(value.updatedAt, '练习记录修改') !== existing.updatedAt) fail('这条练习记录已在其他页面更新。请取消编辑，查看最新内容后再修改。');
            const content = logContent({ rating: 'none', date: localDate(), ...existing, ...value });
            if (!state.practiceItems.some(item => item.id === content.practiceId)) fail('所属练习已删除，请先恢复或创建练习。');
            const log = logRecord({ id: recordId, ...content, createdAt: existing ? existing.createdAt : updatedAt, updatedAt });
            state.practiceLogs = state.practiceLogs.filter(item => item.id !== recordId); state.practiceLogs.unshift(log);
            return { log: copy(log) };
          });
        },
        removePracticeLog(recordId) {
          id(recordId, '练习记录');
          return change(updatedAt => {
            const state = getState(), log = state.practiceLogs.find(item => item.id === recordId);
            state.practiceLogs = state.practiceLogs.filter(item => item.id !== recordId); state.deletedPracticeLogs[recordId] = updatedAt;
            return { log: log ? copy(log) : null };
          });
        },
        restorePracticeLog(value) {
          const record = logRecord(value);
          return change(updatedAt => {
            const state = getState(), existing = state.practiceLogs.find(item => item.id === record.id);
            if (existing) return { log: copy(existing) };
            if (!state.practiceItems.some(item => item.id === record.practiceId)) fail('所属练习已删除，请先恢复练习。');
            const log = logRecord({ ...record, updatedAt });
            state.practiceLogs.unshift(log);
            return { log: copy(log) };
          });
        },
        clearPractices() {
          return change(updatedAt => { const state = getState(); state.practiceItems = []; state.practiceLogs = []; state.deletedPractices = {}; state.deletedPracticeLogs = {}; state.practicesClearedAt = updatedAt; });
        }
      };
    }
    return { fields: names, empty, validate, merge, checkCapacity, timestamps, methods, localDate };
  }
  globalThis.ReaderStudy = Object.freeze({ create });
})();
