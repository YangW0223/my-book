/* Per-book annotations. No translated source is rewritten or fetched. */
(() => {
  'use strict';
  const app = window.ReaderApp;
  if (!app || !app.store?.upsertAnnotation) return;
  const { store, catalogue, current } = app;
  const body = document.body;
  const chapterBody = document.querySelector('article.reader .chapter-body');
  const root = document.getElementById('reader-notes-root');
  const chapterMap = new Map(catalogue.map(chapter => [chapter.id, chapter]));
  const colors = [['yellow', '黄色'], ['green', '绿色'], ['blue', '蓝色'], ['pink', '粉色']];
  const highlightAPI = Boolean(window.CSS?.highlights && window.Highlight);
  const params = new URL(location.href).searchParams;
  let lastAnnotations = '';
  let selectionRecord = null;
  let selectionTimer = 0;
  let selectionToolbar = null;
  let editor = null;
  let editingId = '';
  let list = null;
  let search = null;
  let chapterFilter = null;
  let sort = null;
  let filterType = null;
  let count = null;
  let empty = null;
  let lastFocus = null;

  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function button(text, action, className = 'reader-button') {
    const el = make('button', className, text);
    el.type = 'button';
    if (action) el.dataset.annotationAction = action;
    return el;
  }
  function sectionName(chapterId, sectionId) {
    return chapterMap.get(chapterId)?.sections.find(section => section.id === sectionId)?.title || '本章开篇';
  }
  function records() { return store.snapshot().annotations || []; }
  function focus(el, scroll = false) {
    if (!el) return;
    el.focus({ preventScroll: true });
    if (scroll) el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function notify(message, undo) { app.notify(message, undo); }
  function report(result, message, undo) {
    if (result.saved) notify(message, undo);
    else app.notify('更改仅保留在本页。当前浏览器无法保存，离开前请导出记录。', app.exportReadingData, '导出记录');
  }
  function normalize(text) { return String(text).normalize('NFKC').toLocaleLowerCase().trim(); }
  function noteHref(record, edit = false) {
    const chapter = chapterMap.get(record.chapterId);
    if (!chapter) return './index.html';
    if (edit) return './notes.html?from=' + encodeURIComponent(record.chapterId) + '&edit=' + encodeURIComponent(record.id);
    return chapter.href + '?annotation=' + encodeURIComponent(record.id) + '#' + encodeURIComponent(record.sectionId);
  }
  function textMap() {
    const entries = [];
    let text = '';
    if (!chapterBody) return { entries, text };
    const walker = document.createTreeWalker(chapterBody, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const start = text.length;
      text += node.data;
      entries.push({ node, start, end: text.length });
    }
    return { entries, text };
  }
  function rangeAt(start, end, map = textMap()) {
    const first = map.entries.find(item => item.end > start);
    const last = map.entries.find(item => item.end >= end && item.start < end);
    if (!first || !last || start < 0 || end <= start || end > map.text.length) return null;
    const range = document.createRange();
    range.setStart(first.node, start - first.start);
    range.setEnd(last.node, end - last.start);
    return range;
  }
  function resolveLocator(record, map = textMap()) {
    if (!record.quote || !record.locator) return null;
    const { start, end, prefix = '', suffix = '' } = record.locator;
    if (map.text.slice(start, end) === record.quote
        && (!prefix || map.text.slice(Math.max(0, start - prefix.length), start) === prefix)
        && (!suffix || map.text.slice(end, end + suffix.length) === suffix)) return { start, end };
    const matches = [];
    let index = map.text.indexOf(record.quote);
    while (index !== -1 && matches.length < 1000) {
      matches.push(index);
      index = map.text.indexOf(record.quote, index + 1);
    }
    const exact = matches.filter(at => (!prefix || map.text.slice(Math.max(0, at - prefix.length), at) === prefix)
      && (!suffix || map.text.slice(at + record.quote.length, at + record.quote.length + suffix.length) === suffix));
    const at = exact.length === 1 ? exact[0] : matches.length === 1 ? matches[0] : null;
    return at === null ? null : { start: at, end: at + record.quote.length };
  }
  function clearFallbackHighlights() {
    chapterBody?.querySelectorAll('mark[data-reader-annotation]').forEach(mark => mark.replaceWith(...mark.childNodes));
  }
  function paintHighlights() {
    if (!chapterBody || !current) return;
    if (highlightAPI) CSS.highlights.delete('reader-annotation-active');
    clearFallbackHighlights();
    const map = textMap();
    const annotations = records().filter(record => record.chapterId === current.id && record.quote)
      .map(record => ({ record, position: resolveLocator(record, map) })).filter(item => item.position);
    if (highlightAPI) {
      colors.forEach(([color]) => {
        const ranges = annotations.filter(item => item.record.color === color)
          .map(item => rangeAt(item.position.start, item.position.end, map)).filter(Boolean);
        CSS.highlights.set('reader-annotation-' + color, new Highlight(...ranges));
      });
      return;
    }
    // Fallback wraps only text-node fragments. Heading/link elements remain intact.
    map.entries.forEach(entry => {
      const overlaps = annotations.filter(item => item.position.start < entry.end && item.position.end > entry.start);
      if (!overlaps.length || !entry.node.data) return;
      const cuts = [...new Set([0, entry.node.length, ...overlaps.flatMap(item => [
        Math.max(0, item.position.start - entry.start), Math.min(entry.node.length, item.position.end - entry.start)
      ])])].sort((a, b) => a - b);
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < cuts.length - 1; i += 1) {
        const start = cuts[i], end = cuts[i + 1];
        const winner = overlaps.filter(item => item.position.start < entry.start + end && item.position.end > entry.start + start)
          .sort((a, b) => b.record.updatedAt - a.record.updatedAt)[0];
        const text = entry.node.data.slice(start, end);
        if (winner) {
          const mark = make('mark', 'reader-annotation-mark', text);
          mark.dataset.readerAnnotation = winner.record.id;
          mark.dataset.annotationColor = winner.record.color;
          fragment.append(mark);
        } else fragment.append(document.createTextNode(text));
      }
      entry.node.replaceWith(fragment);
    });
  }
  function sectionFor(node) {
    let id = current.sections[0]?.id || 'chapter-start';
    for (const section of current.sections) {
      const heading = document.getElementById(section.id);
      if (heading && (heading.contains(node) || heading.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING)) id = section.id;
    }
    return id;
  }
  function captureSelection() {
    if (!chapterBody || !current || body.classList.contains('nav-open')) return null;
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return null;
    const range = selection.getRangeAt(0);
    if (!chapterBody.contains(range.startContainer) || !chapterBody.contains(range.endContainer)) return null;
    const before = document.createRange();
    before.selectNodeContents(chapterBody);
    before.setEnd(range.startContainer, range.startOffset);
    let start = before.toString().length;
    const raw = range.toString();
    const quote = raw.trim();
    start += raw.length - raw.trimStart().length;
    if (!quote) return null;
    if (quote.length > 4000) return { tooLong: true };
    const end = start + quote.length;
    const text = textMap().text;
    return {
      chapterId: current.id, sectionId: sectionFor(range.startContainer), quote, note: '', color: 'yellow',
      locator: { start, end, prefix: text.slice(Math.max(0, start - 40), start), suffix: text.slice(end, end + 40) }
    };
  }
  function updateSelection() {
    const selected = captureSelection();
    if (selected?.tooLong) {
      selectionRecord = null;
      selectionToolbar.hidden = false;
      selectionToolbar.dataset.selectionError = 'true';
      selectionToolbar.querySelector('.reader-selection-label').textContent = '请选取 4000 字以内的内容';
      selectionToolbar.querySelectorAll('[data-annotation-action="highlight"], [data-annotation-action="annotate-selection"]').forEach(el => el.disabled = true);
      return;
    }
    selectionRecord = selected;
    delete selectionToolbar.dataset.selectionError;
    selectionToolbar.hidden = !selected;
    if (selected) {
      selectionToolbar.querySelector('.reader-selection-label').textContent = '已选 ' + Array.from(selected.quote).length + ' 字';
      selectionToolbar.querySelectorAll('button').forEach(el => el.disabled = false);
    }
  }
  function saveSelection(edit) {
    if (!selectionRecord || selectionRecord.tooLong) return;
    try {
      const duplicate = records().find(record => record.chapterId === current.id && record.quote === selectionRecord.quote
        && record.locator?.start === selectionRecord.locator.start && record.locator?.end === selectionRecord.locator.end);
      const result = duplicate ? { annotation: duplicate, saved: store.status().persistent } : store.upsertAnnotation(selectionRecord);
      const record = result.annotation;
      selectionRecord = null;
      window.getSelection()?.removeAllRanges();
      selectionToolbar.hidden = true;
      refresh();
      if (edit && result.saved) {
        window.dispatchEvent(new Event('reader:before-navigation'));
        location.href = noteHref(record, true);
      } else report(result, duplicate ? '这段文字已经划线，可在“划线与笔记”中编辑。' : '已保存划线，可在“划线与笔记”中查看。');
    } catch (error) { notify(error.message || '未能保存划线。'); }
  }
  function setupChapterTools() {
    if (!chapterBody || !current) return;
    const topbar = document.querySelector('.reader-topbar');
    const entry = button('记笔记', 'section-note', 'reader-quick-note');
    entry.title = '为当前小节记笔记';
    entry.setAttribute('aria-label', '为当前小节记笔记');
    topbar?.insertBefore(entry, topbar.querySelector('[data-reader-open="settings"]'));
    selectionToolbar = make('section', 'reader-selection-tools');
    selectionToolbar.id = 'reader-selection-tools';
    selectionToolbar.hidden = true;
    selectionToolbar.setAttribute('aria-label', '选中文字操作');
    selectionToolbar.append(make('span', 'reader-selection-label'), button('划线', 'highlight', 'reader-button reader-button-primary'),
      button('划线并记笔记', 'annotate-selection'), button('取消', 'dismiss-selection'));
    body.append(selectionToolbar);
    // Preserve the selected range when desktop buttons receive a mouse press.
    selectionToolbar.addEventListener('pointerdown', event => { if (event.pointerType === 'mouse') event.preventDefault(); });
    document.addEventListener('selectionchange', () => {
      clearTimeout(selectionTimer);
      selectionTimer = setTimeout(updateSelection, 160);
    });
  }
  function labeledSelect(label, id, options) {
    const wrap = make('div', 'reader-notes-filter');
    const caption = make('label', '', label);
    caption.htmlFor = id;
    const select = make('select');
    select.id = id;
    options.forEach(([value, text]) => {
      const option = make('option', '', text);
      option.value = value;
      select.append(option);
    });
    wrap.append(caption, select);
    return { wrap, select };
  }
  function setupNotesPage() {
    if (!root) return;
    const intro = make('div', 'reader-notes-intro');
    count = make('p', 'reader-library-count');
    count.id = 'reader-annotation-count';
    count.setAttribute('role', 'status');
    intro.append(count, button('写一条想法', 'new-note', 'reader-button reader-button-primary'));
    const filters = make('div', 'reader-notes-filters');
    filters.setAttribute('role', 'search');
    filters.setAttribute('aria-label', '筛选划线与笔记');
    const searchWrap = make('div', 'reader-notes-filter reader-notes-search');
    const searchLabel = make('label', '', '搜索摘录与笔记');
    searchLabel.htmlFor = 'reader-annotation-search';
    search = make('input');
    search.id = 'reader-annotation-search';
    search.type = 'search';
    search.placeholder = '关键词、章节或小节';
    search.autocomplete = 'off';
    search.setAttribute('aria-controls', 'reader-annotation-list');
    searchWrap.append(searchLabel, search);
    const chapters = labeledSelect('章节', 'reader-annotation-chapter', [['all', '全部章节'], ...catalogue.map(chapter => [chapter.id, chapter.label + ' · ' + chapter.title])]);
    chapterFilter = chapters.select;
    const types = labeledSelect('类型', 'reader-annotation-type', [['all', '全部记录'], ['highlight', '有划线摘录'], ['note', '有个人笔记']]);
    filterType = types.select;
    const order = labeledSelect('排序', 'reader-annotation-sort', [['recent', '最近修改'], ['chapter', '按章节顺序']]);
    sort = order.select;
    const advanced = make('details', 'reader-notes-advanced');
    advanced.append(make('summary', '', '更多筛选'));
    const advancedFields = make('div', 'reader-notes-advanced-fields');
    advancedFields.append(types.wrap, order.wrap);
    advanced.append(advancedFields);
    filters.append(searchWrap, chapters.wrap, advanced);
    empty = make('div', 'reader-empty');
    empty.id = 'reader-annotation-empty';
    list = make('ol', 'reader-annotations');
    list.id = 'reader-annotation-list';
    root.replaceChildren(intro, filters, empty, list);
    search.addEventListener('input', renderList);
    [chapterFilter, filterType, sort].forEach(select => select.addEventListener('change', renderList));
    renderList();
    const editId = params.get('edit');
    const target = editId && records().find(record => record.id === editId);
    if (target) openEditor(target);
    else if (params.get('write') === '1') {
      const chapterId = chapterMap.has(params.get('from')) ? params.get('from') : catalogue[0].id;
      const chapter = chapterMap.get(chapterId);
      const sectionId = chapter.sections.some(section => section.id === params.get('section')) ? params.get('section') : chapter.sections[0].id;
      openEditor({ chapterId, sectionId, quote: '', note: '', color: 'yellow', locator: null });
    } else if (editId) notify('这条记录已不存在，可以新建笔记或返回阅读。');
  }
  function renderList() {
    if (!list) return;
    const editorFocus = editor?.contains(document.activeElement) ? document.activeElement : null;
    const all = records();
    const query = normalize(search.value);
    const visible = all.filter(record => (chapterFilter.value === 'all' || record.chapterId === chapterFilter.value)
      && (filterType.value === 'all' || (filterType.value === 'highlight' ? Boolean(record.quote) : Boolean(record.note)))
      && (!query || normalize([record.quote, record.note, chapterMap.get(record.chapterId)?.title, sectionName(record.chapterId, record.sectionId)].join(' ')).includes(query)));
    const order = new Map(catalogue.map((chapter, index) => [chapter.id, index]));
    visible.sort((left, right) => {
      if (sort.value !== 'chapter') return right.updatedAt - left.updatedAt || left.id.localeCompare(right.id);
      const diff = order.get(left.chapterId) - order.get(right.chapterId);
      if (diff) return diff;
      const sections = chapterMap.get(left.chapterId).sections;
      const sectionDiff = sections.findIndex(section => section.id === left.sectionId) - sections.findIndex(section => section.id === right.sectionId);
      return sectionDiff || (left.locator?.start || 0) - (right.locator?.start || 0) || left.createdAt - right.createdAt;
    });
    count.textContent = query || chapterFilter.value !== 'all' || filterType.value !== 'all'
      ? '显示 ' + visible.length + ' 条，共 ' + all.length + ' 条记录'
      : all.length + ' 条记录 · ' + all.filter(record => record.quote).length + ' 段划线 · ' + all.filter(record => record.note).length + ' 篇笔记';
    // Keep the active editor and draft intact during filtering or cross-tab updates.
    const editorParent = editor?.parentElement;
    if (editor && editorParent !== root) root.insertBefore(editor, list);
    list.replaceChildren();
    visible.forEach(record => {
      const chapter = chapterMap.get(record.chapterId);
      const li = make('li', 'reader-annotation-card');
      li.dataset.annotationId = record.id;
      li.dataset.annotationColor = record.color;
      const meta = make('div', 'reader-annotation-meta');
      meta.append(make('span', '', chapter.label + ' · ' + sectionName(record.chapterId, record.sectionId)));
      const date = make('time', '', new Date(record.updatedAt).toLocaleDateString('zh-CN'));
      date.dateTime = new Date(record.updatedAt).toISOString();
      meta.append(date);
      li.append(meta);
      if (record.quote) li.append(make('blockquote', 'reader-annotation-quote', record.quote));
      if (record.note) {
        li.append(make('p', 'reader-annotation-note-label', '我的想法'));
        li.append(make('p', 'reader-annotation-note', record.note));
      }
      const actions = make('div', 'reader-annotation-actions');
      const link = make('a', 'reader-annotation-source', (window.ReaderConfig?.title ? '《' + window.ReaderConfig.title + '》 · ' : '') + '返回原文');
      link.href = noteHref(record);
      link.setAttribute('aria-label', '返回' + chapter.label + '“' + sectionName(record.chapterId, record.sectionId) + '”原文');
      actions.append(link, button(record.note ? '编辑想法' : '写下想法', 'edit-note'), button('删除', 'remove-note'));
      li.append(actions);
      list.append(li);
      if (editor && editingId === record.id) li.insertBefore(editor, actions);
    });
    empty.hidden = Boolean(visible.length);
    empty.replaceChildren(make('h2', '', all.length ? '没有找到匹配的记录' : '把值得留下的句子和想法记下来'),
      make('p', '', all.length ? '换个关键词，或清除筛选后再试。' : '阅读时选中文字即可划线；点击“记笔记”可记录当前小节的想法。'));
    if (all.length) empty.append(button('清除筛选', 'reset-filter'));
    else {
      const link = make('a', 'reader-button', '去阅读');
      link.href = './index.html';
      empty.append(link);
    }
    if (editorFocus) focus(editorFocus);
  }
  function closeEditor(returnFocus = true) {
    editor?.remove();
    editor = null;
    editingId = '';
    if (returnFocus) focus(lastFocus?.isConnected ? lastFocus : root.querySelector('[data-annotation-action="new-note"]'));
  }
  function openEditor(record) {
    if (!root) return;
    if (editor) {
      notify('请先保存或取消正在编辑的笔记。');
      focus(editor.querySelector('textarea'), true);
      return;
    }
    closeEditor(false);
    lastFocus = document.activeElement;
    editingId = record.id || '';
    editor = make('form', 'reader-annotation-editor');
    editor.id = 'reader-annotation-editor';
    editor.setAttribute('aria-label', editingId ? '编辑笔记' : '新建小节笔记');
    editor.append(make('h2', '', editingId ? '编辑想法' : '写一条想法'));
    let chapterSelect = null, sectionSelect = null;
    if (!editingId && !record.quote) {
      const fields = make('div', 'reader-note-location-fields');
      const chapters = labeledSelect('所属章节', 'reader-note-location-chapter', catalogue.map(chapter => [chapter.id, chapter.label + ' · ' + chapter.title]));
      chapterSelect = chapters.select;
      chapterSelect.value = record.chapterId;
      const sections = labeledSelect('所属小节', 'reader-note-location-section', []);
      sectionSelect = sections.select;
      function updateSections() {
        sectionSelect.replaceChildren();
        chapterMap.get(chapterSelect.value).sections.forEach(section => {
          const option = make('option', '', section.title); option.value = section.id; sectionSelect.append(option);
        });
      }
      updateSections();
      sectionSelect.value = record.sectionId;
      chapterSelect.addEventListener('change', updateSections);
      fields.append(chapters.wrap, sections.wrap);
      editor.append(fields);
    } else editor.append(make('p', 'reader-help', chapterMap.get(record.chapterId).label + ' · ' + sectionName(record.chapterId, record.sectionId)));
    const label = make('label', '', record.quote ? '我的想法（选填）' : '我的想法');
    label.htmlFor = 'reader-note-text';
    const textarea = make('textarea');
    textarea.id = 'reader-note-text';
    textarea.name = 'note';
    textarea.rows = 5;
    textarea.maxLength = 10000;
    textarea.required = !record.quote;
    textarea.placeholder = '写下你的理解、疑问或行动想法…';
    textarea.value = record.note;
    editor.append(label, textarea);
    let color = record.color || 'yellow';
    if (record.quote) {
      const fieldset = make('fieldset', 'reader-note-colors');
      fieldset.append(make('legend', '', '划线颜色'));
      colors.forEach(([value, text]) => {
        const label = make('label');
        label.dataset.annotationColor = value;
        const input = make('input');
        input.type = 'radio'; input.name = 'annotation-color'; input.value = value; input.checked = value === color;
        input.addEventListener('change', () => { color = value; });
        label.append(input, make('span', '', text)); fieldset.append(label);
      });
      editor.append(fieldset);
    }
    const error = make('p', 'reader-note-error');
    error.setAttribute('role', 'status');
    const actions = make('div', 'reader-panel-actions');
    const save = button('保存笔记', null, 'reader-button reader-button-primary');
    save.type = 'submit';
    actions.append(save, button('取消', 'cancel-edit'));
    editor.append(error, actions);
    editor.addEventListener('submit', event => {
      event.preventDefault();
      const note = textarea.value.trim();
      if (!note && !record.quote) { error.textContent = '请写下笔记内容。'; focus(textarea); return; }
      try {
        store.refresh();
        const latest = record.id && records().find(item => item.id === record.id);
        if (record.id && (!latest || latest.updatedAt !== record.updatedAt)) {
          refresh();
          error.textContent = latest
            ? '这条笔记已在其他页面更新。草稿仍保留在这里，请先复制要保留的文字，再取消编辑，查看最新内容后修改。'
            : '这条笔记已在其他页面删除。草稿仍保留在这里，请先复制要保留的文字，再取消编辑；需要保留时可新建笔记。';
          return;
        }
        const value = { ...record, note, color };
        if (chapterSelect) { value.chapterId = chapterSelect.value; value.sectionId = sectionSelect.value; }
        const result = store.upsertAnnotation(value);
        closeEditor(false);
        renderList();
        report(result, '已保存笔记。');
        const card = Array.from(list.children).find(item => item.dataset.annotationId === result.annotation.id);
        focus(card?.querySelector('[data-annotation-action="edit-note"]') || search, true);
      } catch (failure) { error.textContent = failure.message || '未能保存笔记。'; }
    });
    const card = editingId && Array.from(list.children).find(item => item.dataset.annotationId === editingId);
    if (card) card.insertBefore(editor, card.querySelector('.reader-annotation-actions')); else root.insertBefore(editor, list);
    focus(textarea, true);
  }
  function removeRecord(id) {
    const record = records().find(item => item.id === id);
    if (!record) return;
    const result = store.removeAnnotation(id);
    if (editingId === id) closeEditor(false);
    renderList();
    focus(search);
    report(result, '已删除这条记录。', () => {
      try { const restored = store.restoreAnnotation(record); refresh(); report(restored, '已恢复这条记录。'); }
      catch (error) { notify(error.message); }
    });
  }
  function refresh() {
    const serialized = JSON.stringify(records());
    if (serialized === lastAnnotations) return;
    lastAnnotations = serialized;
    paintHighlights();
    renderList();
  }
  async function followAnnotation() {
    const id = params.get('annotation');
    if (!id || !current || !chapterBody) return;
    const record = records().find(item => item.id === id && item.chapterId === current.id);
    if (!record) { notify('这条记录在当前浏览器中不存在，已打开原小节。'); return; }
    await document.fonts?.ready;
    await Promise.all(Array.from(document.images).map(image => image.decode?.().catch(() => {})));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const position = resolveLocator(record);
    const range = position && rangeAt(position.start, position.end);
    if (!record.quote || !range) {
      const target = document.getElementById(record.sectionId);
      target?.scrollIntoView({ block: 'start', behavior: 'instant' });
      notify(record.quote ? '正文可能已更新，未能精确匹配摘录。已打开所属小节；原摘录仍保存在笔记中。' : '已打开笔记所属小节。');
      return;
    }
    if (highlightAPI) CSS.highlights.set('reader-annotation-active', new Highlight(range));
    const rect = range.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
    window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - inset - 32), behavior: 'instant' });
    const focusTarget = range.startContainer.parentElement;
    if (focusTarget) {
      const previous = focusTarget.getAttribute('tabindex');
      focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
      focusTarget.addEventListener('blur', () => previous === null ? focusTarget.removeAttribute('tabindex') : focusTarget.setAttribute('tabindex', previous), { once: true });
    }
    notify(record.note ? '已定位划线。笔记：' + (record.note.length > 90 ? record.note.slice(0, 90) + '…' : record.note) : '已定位到这段划线。');
  }

  document.addEventListener('click', event => {
    const control = event.target.closest('[data-annotation-action]');
    if (!control) return;
    const action = control.dataset.annotationAction;
    if (action === 'highlight') saveSelection(false);
    else if (action === 'annotate-selection') saveSelection(true);
    else if (action === 'dismiss-selection') { window.getSelection()?.removeAllRanges(); selectionToolbar.hidden = true; selectionRecord = null; }
    else if (action === 'section-note' && current) {
      const position = app.capturePosition();
      window.dispatchEvent(new Event('reader:before-navigation'));
      location.href = './notes.html?from=' + encodeURIComponent(current.id) + '&section=' + encodeURIComponent(position?.sectionId || current.sections[0].id) + '&write=1';
    } else if (action === 'new-note') {
      const from = chapterMap.has(params.get('from')) ? params.get('from') : catalogue[0].id;
      openEditor({ chapterId: from, sectionId: chapterMap.get(from).sections[0].id, quote: '', note: '', color: 'yellow', locator: null });
    } else if (action === 'edit-note') {
      const record = records().find(item => item.id === control.closest('[data-annotation-id]')?.dataset.annotationId);
      if (record) openEditor(record);
    } else if (action === 'remove-note') removeRecord(control.closest('[data-annotation-id]')?.dataset.annotationId);
    else if (action === 'cancel-edit') closeEditor();
    else if (action === 'reset-filter') { search.value = ''; chapterFilter.value = 'all'; filterType.value = 'all'; renderList(); focus(search); }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && selectionToolbar && !selectionToolbar.hidden) {
      selectionToolbar.hidden = true;
      selectionRecord = null;
      window.getSelection()?.removeAllRanges();
    }
  });
  window.addEventListener('reader:state-changed', refresh);
  window.addEventListener('reader:before-navigation', () => { if (selectionToolbar) selectionToolbar.hidden = true; });
  setupChapterTools();
  setupNotesPage();
  refresh();
  followAnnotation();
})();
