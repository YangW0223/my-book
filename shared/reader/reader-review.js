/* Review questions and personal answers stay separate from translated content. */
(() => {
  'use strict';
  const app = window.ReaderApp;
  if (!app || !app.store?.upsertReview) return;
  const { store, catalogue, current } = app;
  const root = document.getElementById('reader-review-root');
  const chapterMap = new Map(catalogue.map(chapter => [chapter.id, chapter]));
  const query = new URL(location.href).searchParams;
  const origin = current?.id || (chapterMap.has(query.get('from')) ? query.get('from') : 'index');
  const sourceLabels = { section: '小节', bookmark: '书签', annotation: '划线与笔记', manual: '自行添加' };
  const filters = [['due', '待复习'], ['scheduled', '已安排'], ['mastered', '已掌握'], ['all', '全部']];
  let activeFilter = 'due';
  let list, empty, search, chapterFilter, count, tabs, editor, editorSlot, workspace, queue, stepper;
  let activeId = '';
  let visibleRecords = [];
  let queueLimit = 40;
  let editingId = '';
  let editingUpdatedAt = 0;
  let lastFocus = null;
  let lastState = '';
  let lastDay = '';
  let frame = 0;
  let sourceFrame = 0;
  let requestedFocus = query.get('focus') || '';
  const openAnswers = new Set();

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function button(text, action, className = 'reader-button') {
    const element = make('button', className, text);
    element.type = 'button';
    if (action) element.dataset.reviewAction = action;
    return element;
  }
  function today() {
    const date = new Date();
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }
  function dateLabel(value) {
    if (!value) return '';
    const parts = value.split('-').map(Number);
    return parts[0] + ' 年 ' + parts[1] + ' 月 ' + parts[2] + ' 日';
  }
  function records() { return store.snapshot().reviewItems || []; }
  function sectionTitle(chapterId, sectionId) {
    return chapterMap.get(chapterId)?.sections.find(section => section.id === sectionId)?.title || '本章开篇';
  }
  function normalize(value) { return String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim(); }
  function sourceMatches(record, source, sourceId) {
    const sectionSource = type => type === 'section' || type === 'bookmark';
    return record.sourceId === sourceId && (record.source === source || sectionSource(record.source) && sectionSource(source));
  }
  function sourceKey(source, sourceId) {
    return (source === 'bookmark' ? 'section' : source) + ':' + sourceId;
  }
  function existing(source, sourceId) { return records().find(record => sourceMatches(record, source, sourceId)); }
  function reviewHref(record) {
    return './review.html?from=' + encodeURIComponent(origin) + '&focus=' + encodeURIComponent(record.id);
  }
  function textHref(record) {
    const chapter = chapterMap.get(record.chapterId);
    if (!chapter) return './index.html';
    const annotation = record.source === 'annotation' && store.snapshot().annotations?.find(item => item.id === record.sourceId);
    return chapter.href + (annotation ? '?annotation=' + encodeURIComponent(annotation.id) : '') + '#' + encodeURIComponent(record.sectionId);
  }
  function focus(element, scroll = false) {
    if (!element || !element.isConnected) return;
    element.focus({ preventScroll: true });
    if (scroll) element.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function report(result, message, undo) {
    if (result.saved) app.notify(message, undo);
    else app.notify(result.message || '更改仅保留在本页，离开前请导出记录。', app.exportReadingData, '导出记录');
  }
  function gotoReview(record) {
    window.dispatchEvent(new Event('reader:before-navigation'));
    location.href = reviewHref(record);
  }

  function addSource(source, sourceId) {
    const previous = existing(source, sourceId);
    if (previous) { gotoReview(previous); return; }
    const snapshot = store.snapshot();
    let chapterId, sectionId, quote = '', answer = '', prompt;
    if (source === 'annotation') {
      const note = snapshot.annotations.find(item => item.id === sourceId);
      if (!note) { app.notify('这条笔记已不存在，请刷新列表后重试。'); return; }
      ({chapterId, sectionId, quote} = note);
      answer = note.note;
      prompt = '这段内容的要点是什么？我可以如何运用？';
    } else if (source === 'bookmark') {
      const bookmark = snapshot.bookmarks.find(item => item.id === sourceId);
      if (!bookmark) { app.notify('这条书签已不存在，请刷新列表后重试。'); return; }
      ({chapterId, sectionId} = bookmark);
      prompt = '回想「' + bookmark.title + '」：要点是什么？';
    } else if (source === 'section' && current) {
      chapterId = current.id;
      sectionId = app.capturePosition()?.sectionId || current.sections[0].id;
      sourceId = chapterId + ':' + sectionId;
      const duplicate = existing('section', sourceId);
      if (duplicate) { gotoReview(duplicate); return; }
      prompt = '回想「' + sectionTitle(chapterId, sectionId) + '」：要点是什么？';
    } else return;
    try {
      const result = store.upsertReview({ chapterId, sectionId, source, sourceId, quote, answer, prompt: prompt.slice(0, 300), status: 'active', dueDate: today() });
      refresh(true);
      if (result.saved) app.notify(result.duplicate ? '这项内容已在复习清单中。' : '已加入复习清单，安排在今天。', () => gotoReview(result.review), '查看复习');
      else report(result, '');
    } catch (error) { app.notify(error.message || '未能加入复习清单。'); }
  }

  function sourceControl(source, sourceId) {
    const group = make('span', 'reader-review-source-control');
    group.dataset.reviewSource = source;
    group.dataset.reviewSourceId = sourceId;
    const add = button('加入复习', 'add-source');
    const link = make('a', 'reader-button', '查看复习');
    link.dataset.reviewView = 'true';
    link.hidden = true;
    group.append(add, link);
    return group;
  }
  function syncSourceControls() {
    sourceFrame = 0;
    const bySource = new Map(records().map(record => [sourceKey(record.source, record.sourceId), record]));
    for (const [selector, actionSelector, source, idField] of [
      ['#reader-annotation-list > [data-annotation-id]', '.reader-annotation-actions', 'annotation', 'annotationId'],
      ['#reader-bookmark-list > [data-bookmark-id]', '.reader-bookmark-actions', 'bookmark', 'bookmarkId']
    ]) {
      document.querySelectorAll(selector).forEach(item => {
        const actions = item.querySelector(actionSelector);
        if (actions && !actions.querySelector('.reader-review-source-control')) actions.append(sourceControl(source, item.dataset[idField]));
      });
    }
    document.querySelectorAll('.reader-review-source-control').forEach(group => {
      const record = bySource.get(sourceKey(group.dataset.reviewSource, group.dataset.reviewSourceId));
      const add = group.querySelector('button');
      const link = group.querySelector('a');
      add.hidden = Boolean(record);
      link.hidden = !record;
      if (record) {
        const href = reviewHref(record);
        if (link.getAttribute('href') !== href) link.setAttribute('href', href);
      }
    });
  }
  function scheduleSourceControls() {
    if (!sourceFrame) sourceFrame = requestAnimationFrame(syncSourceControls);
  }
  function setupSources() {
    if (current) {
      const end = document.getElementById('reader-end-actions');
      end?.append(button('将当前小节加入复习', 'add-section'));
      const sidebar = document.querySelector('.book-nav-footer .nav-locate');
      if (sidebar) {
        const add = button('加入复习', 'add-section', 'reader-button reader-review-current');
        add.title = '将当前小节加入复习清单';
        sidebar.insertAdjacentElement('afterend', add);
      }
    }
    syncSourceControls();
    for (const id of ['reader-annotation-list', 'reader-bookmark-list']) {
      const target = document.getElementById(id);
      if (target) new MutationObserver(scheduleSourceControls).observe(target, {childList: true, subtree: true});
    }
    window.addEventListener('reader:bookmarks-rendered', scheduleSourceControls);
    window.addEventListener('reader:annotations-rendered', scheduleSourceControls);
  }

  function statusOf(record, day = today()) {
    return record.status === 'mastered' ? 'mastered' : record.dueDate <= day ? 'due' : 'scheduled';
  }
  function setupPage() {
    if (!root) return;
    const intro = make('div', 'reader-review-intro');
    count = make('p', 'reader-library-count');
    count.id = 'reader-review-count';
    count.setAttribute('role', 'status');
    intro.append(count, button('新建复习', 'new', 'reader-button reader-button-primary'));
    tabs = make('div', 'reader-review-tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '复习状态');
    filters.forEach(([name, label]) => {
      const tab = button(label, 'filter');
      tab.dataset.reviewFilter = name;
      tab.setAttribute('aria-pressed', String(name === activeFilter));
      tabs.append(tab);
    });
    const fields = make('div', 'reader-review-filters');
    const searchWrap = make('div');
    const searchLabel = make('label', '', '搜索复习内容');
    searchLabel.htmlFor = 'reader-review-search';
    search = make('input');
    search.type = 'search';
    search.id = 'reader-review-search';
    search.placeholder = '问题、摘录或个人理解';
    search.autocomplete = 'off';
    search.setAttribute('aria-controls', 'reader-review-list');
    searchWrap.append(searchLabel, search);
    const chapterWrap = make('div');
    const chapterLabel = make('label', '', '章节');
    chapterLabel.htmlFor = 'reader-review-chapter';
    chapterFilter = make('select');
    chapterFilter.id = 'reader-review-chapter';
    chapterFilter.setAttribute('aria-controls', 'reader-review-list');
    [['all', '全部章节'], ...catalogue.map(chapter => [chapter.id, chapter.label + ' · ' + chapter.title])].forEach(([value, title]) => {
      const option = make('option', '', title);
      option.value = value;
      chapterFilter.append(option);
    });
    chapterWrap.append(chapterLabel, chapterFilter);
    fields.append(searchWrap, chapterWrap);
    empty = make('div', 'reader-empty reader-review-empty');
    empty.id = 'reader-review-empty';
    list = make('ol', 'reader-review-list');
    list.id = 'reader-review-list';
    editorSlot = make('div', 'reader-review-editor-slot');
    workspace = make('div', 'reader-review-workspace');
    const focusColumn = make('section', 'reader-review-focus');
    focusColumn.setAttribute('aria-label', '当前复习内容');
    stepper = make('nav', 'reader-review-stepper');
    stepper.setAttribute('aria-label', '切换复习内容');
    focusColumn.append(list, stepper);
    queue = make('aside', 'reader-review-queue');
    queue.setAttribute('aria-label', '本组复习内容');
    workspace.append(focusColumn, queue);
    root.replaceChildren(intro, tabs, fields, editorSlot, empty, workspace);
    search.addEventListener('input', () => {requestedFocus = ''; renderList();});
    chapterFilter.addEventListener('change', () => {requestedFocus = ''; renderList();});
    const focused = records().find(record => record.id === query.get('focus'));
    if (focused) activeFilter = statusOf(focused);
    renderList();
    if (focused) requestAnimationFrame(() => {
      const item = Array.from(list.children).find(element => element.dataset.reviewId === focused.id);
      if (item) { item.tabIndex = -1; focus(item, true); }
    });
  }

  function makeCard(record) {
    const item = make('li', 'reader-review-card');
    item.dataset.reviewId = record.id;
    item.dataset.reviewStatus = statusOf(record);
    const meta = make('div', 'reader-review-meta');
    const chapter = chapterMap.get(record.chapterId);
    meta.append(make('span', '', chapter.label + ' · ' + sectionTitle(record.chapterId, record.sectionId)));
    const badge = make('span', 'reader-review-status', record.status === 'mastered' ? '已掌握' : record.dueDate < today() ? '待复习 · 已到期' : record.dueDate === today() ? '今天复习' : dateLabel(record.dueDate));
    meta.append(badge);
    const question = make('h2', 'reader-review-question', record.prompt);
    question.tabIndex = -1;
    item.append(meta, make('p', 'reader-review-kicker', '先回想，再看参考'), question);
    item.append(make('p', 'reader-review-recall-hint', '试着用自己的话回答，再与当时留下的内容对照。'));
    const detail = make('details', 'reader-review-answer');
    detail.open = openAnswers.has(record.id);
    const summary = make('summary', '', detail.open ? '收起参考' : '展开参考');
    detail.append(summary);
    const answer = make('div', 'reader-review-answer-content');
    if (record.quote) {
      answer.append(make('p', 'reader-review-answer-label', '摘录'));
      answer.append(make('blockquote', 'reader-review-quote', record.quote));
    }
    if (record.answer) {
      answer.append(make('p', 'reader-review-answer-label', '我的理解'));
      answer.append(make('p', 'reader-review-answer-text', record.answer));
    }
    if (!record.quote && !record.answer) answer.append(make('p', 'reader-review-help', '还没有参考内容。可以返回原文核对，再通过“编辑”补充自己的理解。'));
    const returnLink = make('a', 'reader-button', '返回原文核对');
    returnLink.href = textHref(record);
    answer.append(returnLink);
    detail.append(answer);
    detail.addEventListener('toggle', () => {
      if (!detail.isConnected) return;
      if (detail.open) openAnswers.add(record.id); else openAnswers.delete(record.id);
      summary.textContent = detail.open ? '收起参考' : '展开参考';
      schedule.hidden = record.status !== 'mastered' && !detail.open;
    });
    item.append(detail);
    const schedule = make('div', 'reader-review-schedule');
    schedule.hidden = record.status !== 'mastered' && !detail.open;
    schedule.append(make('p', 'reader-review-schedule-label', record.status === 'mastered' ? '随时可以再回想一次' : '下次什么时候再看？'));
    if (record.status === 'mastered') schedule.append(button('恢复待复习', 'restore-due'));
    else {
      for (const [days, label] of [[1, '明天再看'], [3, '3 天后'], [7, '7 天后']]) {
        const choice = button(label, 'schedule');
        choice.dataset.reviewDays = String(days);
        schedule.append(choice);
      }
      schedule.append(button('已掌握', 'mastered', 'reader-button reader-review-mastered'));
    }
    item.append(schedule);
    const footer = make('div', 'reader-review-card-footer');
    const info = make('p', 'reader-review-history', sourceLabels[record.source] + ' · 已复习 ' + record.reviewCount + ' 次');
    if (record.lastReviewedAt) info.append(document.createTextNode(' · 最近 ' + new Date(record.lastReviewedAt).toLocaleDateString('zh-CN')));
    const actions = make('div', 'reader-review-item-actions');
    actions.append(button('编辑', 'edit'), button('删除', 'remove'));
    footer.append(info, actions);
    item.append(footer);
    return item;
  }
  function renderQueue() {
    if (!queue) return;
    const index = visibleRecords.findIndex(record => record.id === activeId);
    queueLimit = Math.max(queueLimit, Math.ceil((index + 1) / 40) * 40);
    queue.replaceChildren();
    const heading = make('div', 'reader-review-queue-heading');
    heading.append(make('h2', '', '本组复习'), make('span', '', visibleRecords.length + ' 条'));
    queue.append(heading);
    const items = make('ol', 'reader-review-queue-list');
    visibleRecords.slice(0, queueLimit).forEach((record, position) => {
      const item = make('li');
      const select = button('', 'select', 'reader-review-queue-item');
      select.dataset.reviewTarget = record.id;
      select.setAttribute('aria-current', record.id === activeId ? 'true' : 'false');
      const label = make('span', 'reader-review-queue-label');
      label.append(make('span', 'reader-review-queue-prompt', record.prompt));
      label.append(make('span', 'reader-review-queue-context', chapterMap.get(record.chapterId).label + ' · ' + (record.status === 'mastered' ? '已掌握' : record.dueDate <= today() ? '待复习' : dateLabel(record.dueDate))));
      select.append(make('span', 'reader-review-queue-number', String(position + 1).padStart(2, '0')), label);
      item.append(select); items.append(item);
    });
    queue.append(items);
    if (queueLimit < visibleRecords.length) queue.append(button('显示更多（' + queueLimit + ' / ' + visibleRecords.length + '）', 'queue-more', 'reader-button reader-review-more'));
    stepper.replaceChildren();
    const previous = button('上一条', 'step'); previous.dataset.reviewStep = '-1'; previous.disabled = index <= 0;
    const next = button('下一条', 'step'); next.dataset.reviewStep = '1'; next.disabled = index < 0 || index >= visibleRecords.length - 1;
    stepper.append(previous, make('span', '', (index + 1) + ' / ' + visibleRecords.length), next);
  }
  function renderList() {
    if (!list) return;
    const editorFocus = editor?.contains(document.activeElement) ? document.activeElement : null;
    const day = today(), all = records(), words = normalize(search.value).split(' ').filter(Boolean);
    const counts = { due: 0, scheduled: 0, mastered: 0, all: all.length };
    all.forEach(record => counts[statusOf(record, day)] += 1);
    count.textContent = '今天待复习 ' + counts.due + ' 条 · 共 ' + all.length + ' 条';
    tabs.querySelectorAll('[data-review-filter]').forEach(tab => {
      const value = tab.dataset.reviewFilter;
      tab.setAttribute('aria-pressed', String(value === activeFilter));
      tab.textContent = filters.find(([key]) => key === value)[1] + ' ' + counts[value];
    });
    const visible = all.filter(record => (activeFilter === 'all' || statusOf(record, day) === activeFilter)
      && (chapterFilter.value === 'all' || chapterFilter.value === record.chapterId)
      && words.every(word => normalize([record.prompt, record.answer, record.quote, chapterMap.get(record.chapterId).title, sectionTitle(record.chapterId, record.sectionId)].join(' ')).includes(word)));
    visible.sort((left, right) => {
      const states = {due: 0, scheduled: 1, mastered: 2};
      return states[statusOf(left, day)] - states[statusOf(right, day)] || left.dueDate.localeCompare(right.dueDate) || right.updatedAt - left.updatedAt;
    });
    const previousIndex = visibleRecords.findIndex(record => record.id === activeId);
    if (requestedFocus && visible.some(record => record.id === requestedFocus)) activeId = requestedFocus;
    if (!visible.some(record => record.id === activeId)) activeId = visible[Math.min(Math.max(previousIndex, 0), visible.length - 1)]?.id || '';
    requestedFocus = '';
    visibleRecords = visible;
    // Move the same form, rather than rebuilding it, so a refresh keeps unsaved input.
    if (editor) editorSlot.append(editor);
    list.replaceChildren();
    const selected = visible.find(record => record.id === activeId);
    if (selected) {
      const item = makeCard(selected);
      list.append(item);
      if (editor && editingId === selected.id) item.append(editor);
    }
    workspace.hidden = !visible.length;
    renderQueue();
    empty.hidden = visible.length > 0;
    empty.replaceChildren();
    if (!all.length) {
      empty.append(make('h2', '', '把值得回想的内容放在这里'), make('p', '', '阅读时可将当前小节、书签或笔记加入复习，也可以自行写一个问题。'));
      const read = make('a', 'reader-button', '回到全书目录'); read.href = './index.html'; empty.append(read);
    } else if (!words.length && chapterFilter.value === 'all' && activeFilter === 'due') {
      empty.append(make('h2', '', '今天没有待复习内容'), make('p', '', '已安排的内容会在对应日期回到这里，也可以随时查看全部复习。'), button('查看全部', 'show-all'));
    } else empty.append(make('h2', '', '没有匹配的复习内容'), make('p', '', '调整状态、章节或关键词后再试。'), button('清除筛选', 'reset-filter'));
    if (words.length || chapterFilter.value !== 'all') count.textContent += ' · 筛选后 ' + visible.length + ' 条';
    lastDay = day;
    if (editorFocus) focus(editorFocus);
  }

  function closeEditor(returnFocus = true) {
    editor?.remove(); editor = null; editingId = ''; editingUpdatedAt = 0;
    if (returnFocus) focus(lastFocus?.isConnected ? lastFocus : root.querySelector('[data-review-action="new"]'));
  }
  function field(label, id, element) {
    const wrap = make('div', 'reader-review-field');
    const caption = make('label', '', label); caption.htmlFor = id;
    element.id = id;
    wrap.append(caption, element);
    return wrap;
  }
  function openEditor(record) {
    if (!root) return;
    if (editor) { app.notify('请先保存或取消正在编辑的复习。'); focus(editor.querySelector('textarea'), true); return; }
    lastFocus = document.activeElement;
    editingId = record.id || '';
    editingUpdatedAt = record.updatedAt || 0;
    editor = make('form', 'reader-review-editor');
    editor.id = 'reader-review-editor';
    editor.setAttribute('aria-label', editingId ? '编辑复习内容' : '新建复习内容');
    editor.append(make('h2', '', editingId ? '编辑复习' : '新建复习'));
    let chapterSelect, sectionSelect;
    if (!editingId) {
      chapterSelect = make('select');
      catalogue.forEach(chapter => { const option = make('option', '', chapter.label + ' · ' + chapter.title); option.value = chapter.id; chapterSelect.append(option); });
      chapterSelect.value = record.chapterId;
      sectionSelect = make('select');
      const update = () => {
        sectionSelect.replaceChildren();
        chapterMap.get(chapterSelect.value).sections.forEach(section => { const option = make('option', '', section.title); option.value = section.id; sectionSelect.append(option); });
      };
      update(); sectionSelect.value = record.sectionId;
      chapterSelect.addEventListener('change', update);
      const locations = make('div', 'reader-review-location-fields');
      locations.append(field('所属章节', 'reader-review-location-chapter', chapterSelect), field('所属小节', 'reader-review-location-section', sectionSelect));
      editor.append(locations);
    } else editor.append(make('p', 'reader-review-help', chapterMap.get(record.chapterId).label + ' · ' + sectionTitle(record.chapterId, record.sectionId)));
    const prompt = make('textarea'); prompt.rows = 2; prompt.maxLength = 300; prompt.required = true; prompt.value = record.prompt;
    prompt.placeholder = '用一个问题，提醒自己回想这段内容';
    editor.append(field('复习问题', 'reader-review-prompt', prompt));
    if (record.quote) editor.append(make('blockquote', 'reader-review-quote', record.quote));
    const answer = make('textarea'); answer.rows = 5; answer.maxLength = 10000; answer.value = record.answer; answer.placeholder = '用自己的话写下要点、疑问或如何应用（选填）';
    editor.append(field('我的理解（展开后查看）', 'reader-review-answer', answer));
    const date = make('input'); date.type = 'date'; date.required = true; date.value = record.dueDate; date.min = '1900-01-01'; date.max = '2200-12-31';
    editor.append(field('下次复习日期', 'reader-review-date', date));
    if (record.status === 'mastered') editor.append(make('p', 'reader-review-help', '这条内容已标记掌握。需要重新安排时，可先保存，再点“恢复待复习”。'));
    const error = make('p', 'reader-review-error'); error.setAttribute('role', 'status'); editor.append(error);
    const actions = make('div', 'reader-panel-actions');
    const save = button('保存复习', null, 'reader-button reader-button-primary'); save.type = 'submit';
    actions.append(save, button('取消', 'cancel-edit')); editor.append(actions);
    const draft = {...record};
    editor.addEventListener('submit', event => {
      event.preventDefault();
      if (!prompt.value.trim()) { error.textContent = '请写下一个复习问题。'; focus(prompt); return; }
      store.refresh();
      const latest = editingId && records().find(item => item.id === editingId);
      if (editingId && (!latest || latest.updatedAt !== editingUpdatedAt)) {
        error.textContent = latest ? '这条复习已在其他页面更新。请取消编辑，查看最新内容后再修改。' : '这条复习已在其他页面删除。请取消编辑后重新添加。';
        return;
      }
      try {
        const result = store.upsertReview({
          ...draft,
          ...(chapterSelect ? {chapterId: chapterSelect.value, sectionId: sectionSelect.value} : {}),
          prompt: prompt.value.trim(), answer: answer.value, dueDate: date.value
        });
        const record = result.review;
        closeEditor(false);
        activeFilter = statusOf(record); search.value = ''; chapterFilter.value = 'all'; requestedFocus = record.id;
        renderList(); refresh(true);
        const card = Array.from(list.children).find(item => item.dataset.reviewId === record.id);
        if (card) { card.tabIndex = -1; focus(card, true); }
        report(result, '已保存复习内容。');
      } catch (failure) { error.textContent = failure.message || '未能保存复习内容。'; }
    });
    const card = editingId && Array.from(list.children).find(item => item.dataset.reviewId === editingId);
    if (card) card.append(editor); else editorSlot.append(editor);
    focus(prompt, true);
  }

  function refresh(force = false) {
    const signature = JSON.stringify(records());
    if (force || signature !== lastState || lastDay !== today()) {
      lastState = signature;
      lastDay = today();
      renderList();
      syncSourceControls();
    }
  }
  function scheduleRefresh() {
    if (!frame) frame = requestAnimationFrame(() => {frame = 0; refresh();});
  }
  document.addEventListener('click', event => {
    if (event.target.closest('[data-review-view]')) window.dispatchEvent(new Event('reader:before-navigation'));
    const control = event.target.closest('[data-review-action]');
    if (!control) return;
    const action = control.dataset.reviewAction;
    if (action === 'add-source') {
      const source = control.closest('[data-review-source]');
      addSource(source.dataset.reviewSource, source.dataset.reviewSourceId); return;
    }
    if (action === 'add-section') { addSource('section', ''); return; }
    if (!root) return;
    if (action === 'filter') { activeFilter = control.dataset.reviewFilter; requestedFocus = ''; renderList(); return; }
    if (action === 'reset-filter' || action === 'show-all') { activeFilter = 'all'; search.value = ''; chapterFilter.value = 'all'; requestedFocus = ''; renderList(); focus(search); return; }
    if (action === 'cancel-edit') { closeEditor(); return; }
    if (action === 'queue-more') { queueLimit += 40; renderQueue(); return; }
    if (action === 'select' || action === 'step') {
      if (editor) { app.notify('请先保存或取消正在编辑的复习。'); focus(editor.querySelector('textarea'), true); return; }
      const index = visibleRecords.findIndex(record => record.id === activeId);
      const targetId = action === 'select' ? control.dataset.reviewTarget : visibleRecords[index + Number(control.dataset.reviewStep)]?.id;
      if (targetId && visibleRecords.some(record => record.id === targetId)) {
        activeId = targetId; renderList(); focus(list.querySelector('.reader-review-question'), true);
      }
      return;
    }
    if (action === 'new') {
      const chapter = chapterMap.get(origin) || catalogue[0];
      openEditor({chapterId: chapter.id, sectionId: chapter.sections[0].id, source: 'manual', sourceId: '', prompt: '', answer: '', quote: '', status: 'active', dueDate: today()}); return;
    }
    const card = control.closest('[data-review-id]');
    const record = card && records().find(item => item.id === card.dataset.reviewId);
    if (!record) return;
    if (action === 'edit') { openEditor(record); return; }
    if (editor && editingId === record.id) { app.notify('请先保存或取消正在编辑的复习。'); focus(editor.querySelector('textarea'), true); return; }
    try {
      if (action === 'remove') {
        const result = store.removeReview(record.id);
        openAnswers.delete(record.id); refresh(true);
        focus(search);
        report(result, '已移出复习清单。', () => { const restored = store.restoreReview(record); activeFilter = statusOf(restored.review); requestedFocus = restored.review.id; refresh(true); report(restored, '已恢复这条复习。'); });
      } else if (['schedule', 'mastered', 'restore-due'].includes(action)) {
        const options = action === 'mastered' ? {mastered: true} : {days: action === 'restore-due' ? 0 : Number(control.dataset.reviewDays)};
        const result = store.scheduleReview(record.id, options);
        openAnswers.delete(record.id); refresh(true);
        const next = list.querySelector('summary'); focus(next || tabs.querySelector('[aria-pressed="true"]'));
        report(result, action === 'mastered' ? '已标记掌握，可随时恢复待复习。' : action === 'restore-due' ? '已恢复待复习，安排在今天。' : '下次复习：' + dateLabel(result.review.dueDate) + '。');
      }
    } catch (error) { app.notify(error.message || '未能更新复习内容。'); }
  });
  window.addEventListener('reader:state-changed', scheduleRefresh);
  window.addEventListener('pageshow', () => {store.refresh(); refresh(true);});
  document.addEventListener('visibilitychange', () => {if (document.visibilityState === 'visible') {store.refresh(); refresh(true);}});
  // A page left open across midnight must not keep yesterday's due list.
  function refreshAtMidnight() {
    const now = new Date(), midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    setTimeout(() => {refresh(true); refreshAtMidnight();}, Math.max(1000, midnight.getTime() - now.getTime() + 100));
  }
  setupPage(); setupSources(); refresh();
  if (root) refreshAtMidnight();
})();
