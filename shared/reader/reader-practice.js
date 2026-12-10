/* Personal practice goals and logs. All records remain separate from the book. */
(() => {
  'use strict';
  const app = window.ReaderApp;
  if (!app?.store?.upsertPractice) return;
  const { store, catalogue, current } = app;
  const root = document.getElementById('reader-practice-root');
  const chapterMap = new Map(catalogue.map(chapter => [chapter.id, chapter]));
  const ratings = [['none', '暂不评价'], ['difficult', '还需练习'], ['okay', '基本做到'], ['good', '比较顺利']];
  const params = new URL(location.href).searchParams;
  const requestedFocusId = params.get('focus') || '';
  const expanded = new Set();
  let search, chapterFilter, statusFilter, statusTabs, list, count, empty, editorSlot, focusNotice;
  let editor = null;
  let deletingId = '';
  let signature = '';

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function button(text, action, primary = false) {
    const element = make('button', 'reader-button' + (primary ? ' reader-button-primary' : ''), text);
    element.type = 'button';
    if (action) element.dataset.practiceAction = action;
    return element;
  }
  function state() {
    const data = store.snapshot();
    return { goals: data.practiceItems || [], logs: data.practiceLogs || [] };
  }
  function today() {
    const date = new Date();
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }
  function normalize(value) { return String(value || '').normalize('NFKC').toLocaleLowerCase().trim(); }
  function sectionTitle(goal) { return chapterMap.get(goal.chapterId)?.sections.find(section => section.id === goal.sectionId)?.title || '本章开篇'; }
  function place(goal) { return (chapterMap.get(goal.chapterId)?.label || '') + ' · ' + sectionTitle(goal); }
  function focus(element, reveal = false) {
    if (!element?.isConnected || element.closest('[hidden],[inert]')) return;
    element.focus({ preventScroll: true });
    if (reveal) element.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function report(result, text, undo) {
    if (result.saved) app.notify(text, undo);
    else app.notify('更改仅保留在本页。当前浏览器无法保存，离开前请导出记录。', app.exportReadingData, '导出记录');
  }
  function run(action, message) {
    try { const result = action(); refresh(); report(result, message); return result; }
    catch (error) { app.notify(error.message || '未能更新练习记录。'); return null; }
  }
  function selectField(label, id, options) {
    const wrap = make('div', 'reader-practice-field');
    const caption = make('label', '', label);
    caption.htmlFor = id;
    const input = make('select');
    input.id = id;
    options.forEach(([value, text]) => { const option = make('option', '', text); option.value = value; input.append(option); });
    wrap.append(caption, input);
    return { wrap, input };
  }
  function textField(label, id, multiline, maxLength, required = false) {
    const wrap = make('div', 'reader-practice-field');
    const caption = make('label', '', label);
    caption.htmlFor = id;
    const input = make(multiline ? 'textarea' : 'input');
    if (!multiline) input.type = 'text'; else input.rows = 4;
    input.id = id;
    input.maxLength = maxLength;
    input.required = required;
    wrap.append(caption, input);
    return { wrap, input };
  }
  function addChapterEntry() {
    if (!current) return;
    const end = document.getElementById('reader-end-actions');
    if (!end || end.querySelector('[data-practice-entry]')) return;
    const link = make('a', 'reader-button', '记录练习');
    link.dataset.practiceEntry = 'true';
    link.href = './practice.html?from=' + encodeURIComponent(current.id);
    link.addEventListener('click', () => {
      const position = app.capturePosition();
      link.href = './practice.html?' + new URLSearchParams({from: current.id, section: position.sectionId, create: '1'});
      window.dispatchEvent(new Event('reader:before-navigation'));
    });
    end.append(link);
  }
  function setupPage() {
    if (!root) return;
    const intro = make('div', 'reader-practice-intro');
    count = make('p', 'reader-library-count');
    count.id = 'reader-practice-count';
    count.setAttribute('role', 'status');
    intro.append(count, button('新建练习目标', 'new-goal', true));
    const help = make('p', 'reader-practice-guidance', '由你自己制定目标，记录每次真实尝试。完成状态由你手动确认。');
    focusNotice = make('p', 'reader-notice');
    focusNotice.id = 'reader-practice-focus-notice';
    focusNotice.setAttribute('role', 'status');
    focusNotice.hidden = true;
    const filters = make('div', 'reader-practice-filters');
    filters.setAttribute('role', 'search');
    filters.setAttribute('aria-label', '筛选练习目标');
    const query = textField('搜索目标与记录', 'reader-practice-search', false, 200);
    query.input.type = 'search';
    query.input.autocomplete = 'off';
    query.input.placeholder = '目标、心得或章节关键词';
    query.input.setAttribute('aria-controls', 'reader-practice-list');
    search = query.input;
    const chapters = selectField('章节', 'reader-practice-chapter', [['all', '全部章节'], ...catalogue.map(chapter => [chapter.id, chapter.label + ' · ' + chapter.title])]);
    chapterFilter = chapters.input;
    statusFilter = make('input');
    statusFilter.type = 'hidden'; statusFilter.id = 'reader-practice-status'; statusFilter.value = 'active';
    statusTabs = make('div', 'reader-practice-status-tabs');
    statusTabs.setAttribute('role', 'group');
    statusTabs.setAttribute('aria-label', '练习状态');
    [['active', '进行中'], ['completed', '已完成'], ['all', '全部目标']].forEach(([value, label]) => {
      const tab = button(label, 'filter-status');
      tab.dataset.practiceStatus = value; tab.dataset.practiceLabel = label;
      statusTabs.append(tab);
    });
    filters.append(query.wrap, chapters.wrap, statusFilter);
    editorSlot = make('div', 'reader-practice-editor-slot');
    list = make('ol', 'reader-practice-list');
    list.id = 'reader-practice-list';
    empty = make('section', 'reader-empty');
    empty.id = 'reader-practice-empty';
    root.replaceChildren(intro, help, focusNotice, statusTabs, filters, editorSlot, empty, list);
    search.addEventListener('input', renderList);
    chapterFilter.addEventListener('change', renderList);
    const focused = state().goals.find(goal => goal.id === requestedFocusId);
    if (focused) statusFilter.value = focused.status;
    renderList();
    if (focused && params.get('create') !== '1') requestAnimationFrame(() => {
      const card = Array.from(list.children).find(element => element.dataset.practiceId === focused.id);
      if (card) { card.tabIndex = -1; focus(card, true); }
    });
    if (params.get('create') === '1') {
      const chapterId = chapterMap.has(params.get('from')) ? params.get('from') : catalogue[0]?.id;
      const chapter = chapterMap.get(chapterId);
      if (chapter) {
        const sectionId = chapter.sections.some(section => section.id === params.get('section')) ? params.get('section') : chapter.sections[0].id;
        openGoalEditor({ chapterId, sectionId, title: '', description: '', status: 'active' });
      }
    }
  }
  function makeHistory(goal, logs, query) {
    const details = make('details', 'reader-practice-history');
    details.open = expanded.has(goal.id) || Boolean(query && logs.some(log => normalize(log.note).includes(query)));
    details.append(make('summary', '', '查看练习记录（' + logs.length + ' 条）'));
    details.addEventListener('toggle', () => { if (!details.isConnected) return; if (details.open) expanded.add(goal.id); else expanded.delete(goal.id); });
    if (!logs.length) {
      details.append(make('p', 'reader-practice-no-logs', '还没有记录。完成一次真实尝试后，写下过程和感受。'));
      return details;
    }
    const history = make('ol', 'reader-practice-logs');
    logs.forEach(log => {
      const row = make('li', 'reader-practice-log');
      row.dataset.practiceLogId = log.id;
      const meta = make('div', 'reader-practice-log-meta');
      const date = make('time', '', log.date);
      date.dateTime = log.date;
      meta.append(date);
      if (log.rating !== 'none') meta.append(make('span', 'reader-practice-rating', '自评：' + (ratings.find(item => item[0] === log.rating)?.[1] || '暂不评价')));
      row.append(meta, make('p', 'reader-practice-log-note', log.note));
      const controls = make('div', 'reader-practice-log-actions');
      controls.append(button('编辑记录', 'edit-log'), button('删除记录', 'delete-log'));
      row.append(controls);
      history.append(row);
    });
    details.append(history);
    return details;
  }
  function renderList() {
    if (!root) return;
    const editorFocus = editor?.form.contains(document.activeElement) ? document.activeElement : null;
    const { goals, logs } = state();
    focusNotice.hidden = !requestedFocusId || goals.some(goal => goal.id === requestedFocusId);
    focusNotice.textContent = focusNotice.hidden ? '' : store.status().persistent
      ? '未找到这个练习目标。它可能已被删除，或保存在其他书籍或浏览器中。可以查看本书现有的练习。'
      : '暂时无法定位这个练习目标。本地记录目前不可用，请在本书的数据页检查记录或恢复已有备份。';
    const query = normalize(search.value);
    const byGoal = new Map(goals.map(goal => [goal.id, []]));
    logs.forEach(log => byGoal.get(log.practiceId)?.push(log));
    byGoal.forEach(items => items.sort((left, right) => right.date.localeCompare(left.date) || right.createdAt - left.createdAt || left.id.localeCompare(right.id)));
    const shown = goals.filter(goal => (chapterFilter.value === 'all' || goal.chapterId === chapterFilter.value)
      && (statusFilter.value === 'all' || goal.status === statusFilter.value)
      && (!query || normalize([goal.title, goal.description, chapterMap.get(goal.chapterId)?.title, place(goal), ...byGoal.get(goal.id).map(log => log.note)].join(' ')).includes(query)));
    shown.sort((left, right) => {
      const leftDate = byGoal.get(left.id)[0]?.date || '';
      const rightDate = byGoal.get(right.id)[0]?.date || '';
      return (left.status === 'completed') - (right.status === 'completed') || rightDate.localeCompare(leftDate) || right.updatedAt - left.updatedAt || left.id.localeCompare(right.id);
    });
    const active = goals.filter(goal => goal.status === 'active').length;
    count.textContent = active + ' 个进行中 · ' + (goals.length - active) + ' 个已完成 · ' + logs.length + ' 条记录';
    statusTabs.querySelectorAll('[data-practice-status]').forEach(tab => {
      const value = tab.dataset.practiceStatus;
      const total = value === 'all' ? goals.length : value === 'active' ? active : goals.length - active;
      tab.textContent = tab.dataset.practiceLabel + ' ' + total;
      tab.setAttribute('aria-pressed', String(statusFilter.value === value));
    });
    // Keep the original form and its draft when another page updates the store.
    if (editor) editorSlot.append(editor.form);
    list.replaceChildren();
    shown.forEach(goal => {
      const card = make('li', 'reader-practice-card');
      card.dataset.practiceId = goal.id;
      const heading = make('div', 'reader-practice-card-heading');
      heading.append(make('h2', '', goal.title));
      const badge = make('span', 'reader-practice-badge', goal.status === 'completed' ? '已完成' : '进行中');
      badge.dataset.status = goal.status;
      heading.append(badge);
      card.append(heading);
      const source = make('a', 'reader-practice-source', place(goal));
      source.href = chapterMap.get(goal.chapterId).href + '#' + encodeURIComponent(goal.sectionId);
      source.setAttribute('aria-label', '返回原文：' + place(goal));
      card.append(source);
      if (goal.description) card.append(make('p', 'reader-practice-description', goal.description));
      const related = byGoal.get(goal.id);
      const meta = make('p', 'reader-practice-card-summary', related.length ? related.length + ' 次记录 · 最近一次 ' + related[0].date : '还没有练习记录');
      card.append(meta);
      const actions = make('div', 'reader-practice-actions');
      actions.append(button('记录一次', 'new-log', true), button(goal.status === 'completed' ? '重新开始' : '标记完成', 'toggle-goal'), button('编辑目标', 'edit-goal'), button('删除目标', 'delete-goal'));
      card.append(actions);
      if (editor?.goalId === goal.id) card.append(editor.form);
      card.append(makeHistory(goal, related, query));
      if (deletingId === goal.id) {
        const confirmation = make('section', 'reader-practice-delete-confirm');
        confirmation.setAttribute('aria-label', '确认删除练习');
        confirmation.append(make('p', '', '删除这个练习目标' + (related.length ? '及其 ' + related.length + ' 条记录' : '') + '？删除后可立即撤销。'));
        const controls = make('div', 'reader-panel-actions');
        controls.append(button('确认删除', 'confirm-delete-goal'), button('取消', 'cancel-delete-goal'));
        confirmation.append(controls);
        card.append(confirmation);
      }
      list.append(card);
    });
    empty.hidden = shown.length > 0;
    empty.replaceChildren(make('h2', '', goals.length ? '没有找到匹配的练习' : '把想练习的事写下来'),
      make('p', '', goals.length ? '试试其他关键词，或清除筛选。' : '先新建自己的练习目标，再记录每次真实尝试。可关联书中的章节和小节。'));
    if (goals.length) empty.append(button('清除筛选', 'reset-filter'));
    if (editorFocus) focus(editorFocus);
  }
  function returnFocus(goalId, action) {
    const card = Array.from(list.children).find(element => element.dataset.practiceId === goalId);
    focus(card?.querySelector('[data-practice-action="' + action + '"]') || search, true);
  }
  function closeEditor(returnToControl = true) {
    const previous = editor;
    editor = null;
    previous?.form.remove();
    if (returnToControl && previous) {
      if (previous.trigger?.isConnected) focus(previous.trigger, true);
      else returnFocus(previous.goalId, previous.type === 'log' ? 'new-log' : 'edit-goal');
    }
  }
  function beginEditor(type, title, goalId = '') {
    if (editor) {
      app.notify('请先保存或取消正在编辑的内容。');
      focus(editor.form.querySelector('input,textarea'), true);
      return null;
    }
    deletingId = '';
    const form = make('form', 'reader-practice-editor');
    form.id = 'reader-practice-editor';
    form.setAttribute('aria-label', title);
    form.append(make('h2', '', title));
    editor = { type, goalId, form, trigger: document.activeElement };
    const card = goalId && Array.from(list.children).find(item => item.dataset.practiceId === goalId);
    if (card) card.insertBefore(form, card.querySelector('.reader-practice-history')); else editorSlot.append(form);
    return form;
  }
  function editorActions(form, error) {
    error.className = 'reader-practice-error';
    error.setAttribute('role', 'status');
    const actions = make('div', 'reader-panel-actions');
    const save = button('保存', null, true);
    save.type = 'submit';
    actions.append(save, button('取消', 'cancel-editor'));
    form.append(error, actions);
  }
  function openGoalEditor(goal) {
    const form = beginEditor('goal', goal.id ? '编辑练习目标' : '新建练习目标', goal.id || '');
    if (!form) return;
    const title = textField('练习目标', 'reader-practice-title', false, 200, true);
    title.input.value = goal.title;
    title.input.placeholder = '写下你准备尝试的一件具体事情';
    const description = textField('行动说明（选填）', 'reader-practice-description', true, 4000);
    description.input.value = goal.description;
    description.input.placeholder = '准备在什么情境下练习？想观察什么变化？';
    const fields = make('div', 'reader-practice-location');
    const chapters = selectField('关联章节', 'reader-practice-location-chapter', catalogue.map(chapter => [chapter.id, chapter.label + ' · ' + chapter.title]));
    chapters.input.value = goal.chapterId;
    const sections = selectField('关联小节', 'reader-practice-location-section', []);
    function updateSections() {
      sections.input.replaceChildren();
      chapterMap.get(chapters.input.value).sections.forEach(section => { const option = make('option', '', section.title); option.value = section.id; sections.input.append(option); });
    }
    updateSections();
    sections.input.value = goal.sectionId;
    chapters.input.addEventListener('change', updateSections);
    fields.append(chapters.wrap, sections.wrap);
    form.append(title.wrap, description.wrap, fields);
    const error = make('p');
    editorActions(form, error);
    form.addEventListener('submit', event => {
      event.preventDefault();
      try {
        store.refresh();
        const latest = goal.id ? state().goals.find(item => item.id === goal.id) : null;
        if (goal.id && !latest) throw new Error('这个练习已在其他页面删除，请先取消编辑。');
        if (latest && ['title', 'description', 'chapterId', 'sectionId'].some(key => latest[key] !== goal[key])) {
          throw new Error('这个练习目标已在其他页面修改。请先复制要保留的文字，再取消编辑，查看最新内容后修改。');
        }
        const value = {chapterId: chapters.input.value, sectionId: sections.input.value, title: title.input.value.trim(), description: description.input.value.trim(), status: latest?.status || 'active'};
        if (goal.id) { value.id = goal.id; value.updatedAt = latest.updatedAt; }
        const result = store.upsertPractice(value);
        closeEditor(false);
        if (!goal.id) { search.value = ''; chapterFilter.value = 'all'; statusFilter.value = 'active'; }
        refresh(true);
        report(result, goal.id ? '已更新练习目标。' : '已建立练习目标，可以记录第一次尝试。');
        returnFocus(result.practice.id, 'new-log');
      } catch (failure) { error.textContent = failure.message || '未能保存练习目标。'; }
    });
    focus(title.input, true);
  }
  function openLogEditor(goal, record = null) {
    const form = beginEditor('log', record ? '编辑练习记录' : '记录一次练习', goal.id);
    if (!form) return;
    form.append(make('p', 'reader-practice-editor-context', goal.title));
    const dateField = make('div', 'reader-practice-field');
    const dateLabel = make('label', '', '练习日期');
    dateLabel.htmlFor = 'reader-practice-date';
    const date = make('input');
    date.type = 'date';
    date.id = 'reader-practice-date';
    date.required = true;
    date.value = record ? record.date : today();
    dateField.append(dateLabel, date);
    const selfRating = selectField('这次的感受（选填）', 'reader-practice-rating', ratings);
    selfRating.input.value = record?.rating || 'none';
    const meta = make('div', 'reader-practice-location');
    meta.append(dateField, selfRating.wrap);
    const note = textField('实践内容与心得', 'reader-practice-log-note', true, 10000, true);
    note.input.value = record?.note || '';
    note.input.placeholder = '这次做了什么？遇到了什么？下次准备怎样调整？';
    form.append(meta, note.wrap, make('p', 'reader-practice-form-help', '同一天可以记录多次尝试。自评只描述这次练习，不会自动标记目标完成。'));
    const error = make('p');
    editorActions(form, error);
    form.addEventListener('submit', event => {
      event.preventDefault();
      try {
        store.refresh();
        const data = state();
        if (!data.goals.some(item => item.id === goal.id)) throw new Error('这个练习目标已被删除，请先取消编辑。');
        const latest = record ? data.logs.find(log => log.id === record.id) : null;
        if (record && !latest) throw new Error('这条记录已在其他页面删除，请先取消编辑。');
        if (latest && latest.updatedAt !== record.updatedAt) {
          throw new Error('这条练习记录已在其他页面修改。请先复制要保留的文字，再取消编辑，查看最新内容后修改。');
        }
        const value = {practiceId: goal.id, date: date.value, note: note.input.value.trim(), rating: selfRating.input.value};
        if (record) { value.id = record.id; value.updatedAt = latest.updatedAt; }
        const result = store.upsertPracticeLog(value);
        expanded.add(goal.id);
        closeEditor(false);
        refresh(true);
        report(result, record ? '已更新练习记录。' : '已记录这次练习。');
        returnFocus(goal.id, 'new-log');
      } catch (failure) { error.textContent = failure.message || '未能保存练习记录。'; }
    });
    focus(note.input, true);
  }
  function removeGoal(goal) {
    try {
      const result = store.removePractice(goal.id);
      deletingId = '';
      expanded.delete(goal.id);
      refresh(true);
      focus(search);
      report(result, '已删除练习目标及其记录。', () => run(() => store.restorePractice({practice: result.practice, logs: result.logs}), '已恢复练习目标和记录。'));
    } catch (error) { app.notify(error.message || '未能删除练习目标。'); }
  }
  function removeLog(log) {
    try {
      const result = store.removePracticeLog(log.id);
      refresh(true);
      returnFocus(log.practiceId, 'new-log');
      report(result, '已删除这条练习记录。', () => run(() => store.restorePracticeLog(result.log), '已恢复练习记录。'));
    } catch (error) { app.notify(error.message || '未能删除练习记录。'); }
  }
  document.addEventListener('click', event => {
    const control = event.target.closest('[data-practice-action]');
    if (!root || !control || !root.contains(control)) return;
    const action = control.dataset.practiceAction;
    const data = state();
    const goalId = control.closest('[data-practice-id]')?.dataset.practiceId;
    const goal = data.goals.find(item => item.id === goalId);
    const logId = control.closest('[data-practice-log-id]')?.dataset.practiceLogId;
    const log = data.logs.find(item => item.id === logId);
    if (action === 'new-goal') {
      const chapter = chapterMap.get(chapterFilter.value) || chapterMap.get(params.get('from')) || catalogue[0];
      openGoalEditor({chapterId: chapter.id, sectionId: chapter.sections[0].id, title: '', description: '', status: 'active'});
    } else if (action === 'filter-status') { statusFilter.value = control.dataset.practiceStatus; renderList(); }
    else if (action === 'cancel-editor') closeEditor();
    else if (action === 'reset-filter') { search.value = ''; chapterFilter.value = 'all'; statusFilter.value = 'all'; renderList(); focus(search); }
    else if (action === 'edit-goal' && goal) openGoalEditor(goal);
    else if (action === 'new-log' && goal) openLogEditor(goal);
    else if (action === 'edit-log' && goal && log) openLogEditor(goal, log);
    else if (action === 'toggle-goal' && goal) {
      run(() => store.setPracticeCompleted(goal.id, goal.status !== 'completed'), goal.status === 'completed' ? '已重新开始这个练习。' : '已将这个目标标记为完成。');
      returnFocus(goal.id, 'toggle-goal');
    } else if (action === 'delete-goal' && goal) {
      if (editor?.goalId === goal.id) { app.notify('请先保存或取消这个练习的编辑内容。'); focus(editor.form.querySelector('input,textarea'), true); return; }
      deletingId = goal.id;
      renderList();
      const card = Array.from(list.children).find(element => element.dataset.practiceId === goal.id);
      focus(card?.querySelector('[data-practice-action="cancel-delete-goal"]'), true);
    } else if (action === 'cancel-delete-goal') { deletingId = ''; renderList(); returnFocus(goalId, 'delete-goal'); }
    else if (action === 'confirm-delete-goal' && goal) removeGoal(goal);
    else if (action === 'delete-log' && log) {
      if (editor?.goalId === log.practiceId) { app.notify('请先保存或取消这个练习的编辑内容。'); focus(editor.form.querySelector('input,textarea'), true); return; }
      removeLog(log);
    }
  });
  function refresh(force = false) {
    if (!root) return;
    const next = JSON.stringify(state());
    if (!force && next === signature) return;
    signature = next;
    const previous = document.activeElement;
    const previousCard = previous?.closest('[data-practice-id]');
    const previousLog = previous?.closest('[data-practice-log-id]');
    const previousAction = previous?.dataset.practiceAction;
    renderList();
    if (previousCard && !previous.isConnected) {
      const card = Array.from(list.children).find(item => item.dataset.practiceId === previousCard.dataset.practiceId);
      const log = card && previousLog ? Array.from(card.querySelectorAll('[data-practice-log-id]')).find(item => item.dataset.practiceLogId === previousLog.dataset.practiceLogId) : null;
      const destination = (log || card)?.querySelector(previousAction ? '[data-practice-action="' + previousAction + '"]' : 'summary');
      focus(destination || search);
    }
  }
  window.addEventListener('reader:state-changed', () => refresh());
  addChapterEntry();
  setupPage();
  refresh();
})();
