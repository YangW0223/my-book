/* Cross-book views only read ReaderStore; all edits stay in each book's pages. */
(() => {
  'use strict';
  const source = document.getElementById('bookshelf-data');
  if (!source) return;
  let payload;
  try { payload = JSON.parse(source.textContent); } catch (_) { return; }
  if (!Array.isArray(payload.books)) return;
  const books = payload.books;
  const ready = books.filter(book => book.status === 'ready' && book.catalogue?.length);
  const mode = payload.mode || 'shelf';
  const stores = new Map();
  const snapshots = new Map();
  const cards = Array.from(document.querySelectorAll('[data-book-id]'));
  const warning = document.getElementById('shelf-storage-notice');
  const search = document.getElementById('shelf-search');
  const clear = document.getElementById('shelf-search-clear');
  const bookList = document.getElementById('book-list');
  const sort = document.getElementById('shelf-sort');
  const initialOrder = new Map(books.map((book, index) => [book.id, index]));
  let filter = 'all';
  const hubTabs = mode === 'notes' ? ['notes', 'bookmarks'] : ['review', 'practice'];
  const tabFromURL = () => {
    const requested = new URL(location.href).searchParams.get('tab');
    return hubTabs.includes(requested) ? requested : hubTabs[0];
  };
  let selectedTab = tabFromURL();
  let unavailable = [];
  let signature = '';

  const byId = id => document.getElementById(id);
  const normalize = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const base = book => './' + encodeURIComponent(book.directory) + '/';
  const chapterFor = (book, record) => record && book.catalogue.find(chapter => chapter.id === record.chapterId);
  const time = value => typeof value === 'number' && Number.isFinite(value) ? value : Date.parse(value || '') || 0;
  const newFirst = (left, right) => time(right.record.updatedAt || right.record.createdAt) - time(left.record.updatedAt || left.record.createdAt);
  const items = (data, name) => Array.isArray(data?.[name]) ? data[name] : [];
  const setText = (id, value) => { const target = byId(id); if (target) target.textContent = value; };
  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function link(text, href, className) {
    const element = make('a', className, text);
    element.href = href;
    return element;
  }
  function today() {
    const date = new Date();
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }
  function displayDate(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    const now = new Date();
    return (date.getFullYear() === now.getFullYear() ? '' : date.getFullYear() + ' 年 ') + (date.getMonth() + 1) + ' 月 ' + date.getDate() + ' 日';
  }
  function recordPlace(book, record) {
    const chapter = chapterFor(book, record);
    const section = chapter?.sections.find(item => item.id === record.sectionId);
    return [chapter?.label, section?.title].filter(Boolean).join(' · ');
  }
  function recordHref(book, record, annotation = false, resume = false) {
    const chapter = chapterFor(book, record);
    if (!chapter) return base(book) + 'index.html';
    const query = annotation ? '?annotation=' + encodeURIComponent(record.id) : resume ? '?reader-resume=1' : '';
    return base(book) + chapter.href.replace(/^\.\//, '') + query + (record.sectionId ? '#' + encodeURIComponent(record.sectionId) : '');
  }
  function allRecords(name) {
    return ready.flatMap(book => items(snapshots.get(book.id), name).map(record => ({ book, record })));
  }
  function validRecent(book, data) {
    const record = data?.lastRead;
    const chapter = chapterFor(book, record);
    return chapter?.sections.some(section => section.id === record.sectionId) ? { book, record, chapter } : null;
  }
  function dueItems(data) {
    const date = today();
    return items(data, 'reviewItems').filter(record => record.status === 'active' && record.dueDate <= date);
  }
  function bookSummary(book, data) {
    const numbered = book.catalogue.filter(chapter => (chapter.kind || (chapter.id === 'preface' ? 'preface' : 'chapter')) === 'chapter');
    const other = book.catalogue.length - numbered.length;
    const completed = numbered.filter(chapter => data?.readState?.[chapter.id]?.completed).length;
    return numbered.length ? (completed ? `已读 ${completed} / ${numbered.length} 章` : `${numbered.length} 章`) + (other ? ` · 另有 ${other} 篇` : '') : `${other} 篇已收录`;
  }

  ready.forEach(book => {
    try {
      if (window.ReaderStore) stores.set(book.id, window.ReaderStore.create(book.catalogue, { bookId: book.id, title: book.title }));
    } catch (_) { /* Static navigation remains usable when a store cannot be read. */ }
  });

  function renderBookProgress(book, card) {
    const data = snapshots.get(book.id);
    const recent = validRecent(book, data);
    const summary = card.querySelector('[data-book-summary]');
    const detail = card.querySelector('[data-book-position]');
    const meter = card.querySelector('[data-book-progress]');
    const primary = card.querySelector('[data-book-start]');
    if (!summary || !primary) return;
    summary.textContent = data ? bookSummary(book, data) : '本地记录暂不可用';
    if (recent) {
      primary.href = recordHref(book, recent.record, false, true);
      primary.querySelector('span').textContent = '继续阅读';
      primary.setAttribute('aria-label', `继续阅读《${book.title}》${recordPlace(book, recent.record)}`);
      detail.textContent = `${recent.chapter.label} · 本篇 ${Math.round(recent.record.percent)}%`;
      detail.hidden = false;
      meter.value = recent.record.percent;
      meter.hidden = false;
      meter.setAttribute('aria-label', `${recent.chapter.label}上次阅读进度`);
    } else {
      primary.href = data ? base(book) + book.catalogue[0].href.replace(/^\.\//, '') : base(book) + 'index.html';
      primary.querySelector('span').textContent = data ? '开始阅读' : '打开目录';
      primary.setAttribute('aria-label', `${data ? '开始阅读' : '查看目录'}《${book.title}》`);
      detail.hidden = true;
      meter.hidden = true;
    }
  }

  function renderFeatured(recent) {
    const container = byId('shelf-featured-cover');
    if (!container) return;
    const book = recent?.book || ready[0];
    if (!book) return;
    const card = cards.find(item => item.dataset.bookId === book.id);
    const cover = card?.querySelector('[data-book-cover],.shelf-cover-type');
    if (cover && container.dataset.bookId !== book.id) {
      container.replaceChildren(cover.cloneNode(true));
      container.dataset.bookId = book.id;
    }
    const available = snapshots.has(book.id);
    byId('shelf-featured-label').querySelector('span').textContent = recent ? '继续阅读' : available ? '从这里开始' : '打开一本书';
    setText('shelf-featured-title', book.title);
    const first = book.catalogue[0];
    setText('shelf-featured-position', recent ? recent.chapter.label + ' · ' + recent.chapter.title : first.label + ' · ' + first.title);
    const progress = byId('shelf-featured-progress');
    progress.hidden = !recent;
    if (recent) {
      progress.querySelector('progress').value = recent.record.percent;
      progress.querySelector('span').textContent = '本篇 ' + Math.round(recent.record.percent) + '%';
    }
    const start = byId('shelf-featured-start');
    start.href = recent ? recordHref(book, recent.record, false, true) : base(book) + (available ? first.href.replace(/^\.\//, '') : 'index.html');
    start.querySelector('span').textContent = recent ? '继续阅读' : available ? '开始阅读' : '打开目录';
    start.setAttribute('aria-label', `${recent ? '继续阅读' : available ? '开始阅读' : '打开目录'}《${book.title}》`);
    setText('shelf-featured-note', recent ? '停在了「' + (recent.chapter.sections.find(section => section.id === recent.record.sectionId)?.title || recent.chapter.title) + '」。接着读一会儿吧。' : book.description || '从这一页，开始一段阅读。');
    setText('shelf-welcome', recent ? '接着上次的阅读，或让一本新书带你走远一点。' : unavailable.length ? '选择一本书，继续你的阅读。' : '选一本喜欢的书，从这一页开始。');
  }

  function renderMemory() {
    const target = byId('shelf-memory-text');
    if (!target) return;
    const latest = allRecords('annotations').sort(newFirst)[0];
    if (latest) {
      setText('shelf-memory-label', latest.record.note ? '上次写下的想法' : '从笔记里，再读一次');
      target.textContent = latest.record.note || latest.record.quote;
      setText('shelf-memory-source', (latest.record.note ? '我的想法' : '原文摘录') + ' · 《' + latest.book.title + '》');
      byId('shelf-memory-link').href = base(latest.book) + 'notes.html';
      byId('shelf-memory-link').textContent = '重读这本书的笔记';
    } else {
      setText('shelf-memory-label', '阅读留下的痕迹');
      target.textContent = '把喜欢的句子，留给以后的自己。';
      setText('shelf-memory-source', unavailable.length ? '本地记录恢复可用后，这里会显示你的笔记。' : '划线与想法，会在这里与你重逢。');
      byId('shelf-memory-link').href = './notes.html';
      byId('shelf-memory-link').textContent = '打开笔记';
    }
  }

  function renderNavigation(recent, due) {
    document.querySelectorAll('[data-site-due]').forEach(node => {
      node.textContent = String(due);
      node.hidden = !due;
      node.setAttribute('aria-label', due + ' 条待复习');
    });
    setText('shelf-due-label', due ? due + ' 条待复习' : '我的学习');
    const recentBlock = document.querySelector('[data-site-recent]');
    if (!recentBlock) return;
    recentBlock.hidden = !recent;
    if (!recent) return;
    const recentLink = recentBlock.querySelector('[data-site-recent-link]');
    recentLink.href = recordHref(recent.book, recent.record, false, true);
    recentLink.setAttribute('aria-label', '继续阅读《' + recent.book.title + '》');
    recentBlock.querySelector('[data-site-recent-title]').textContent = recent.book.title;
    const original = cards.find(card => card.dataset.bookId === recent.book.id)?.querySelector('[data-book-cover]');
    const previous = recentLink.querySelector('img');
    if (previous) previous.remove();
    if (original) {
      const copy = original.cloneNode(true);
      copy.alt = '';
      recentLink.prepend(copy);
    }
  }

  function renderFilter() {
    if (!search || !bookList) return;
    const query = normalize(search.value);
    const words = query.split(' ').filter(Boolean);
    let shown = 0;
    cards.forEach(card => {
      const book = books.find(item => item.id === card.dataset.bookId);
      if (!book) return;
      const haystack = normalize([book.title, book.originalTitle, book.author, book.description].join(' '));
      const matches = (filter === 'all' || book.status === filter) && words.every(word => haystack.includes(word));
      card.closest('li').hidden = !matches;
      if (matches) shown += 1;
    });
    const ordered = cards.slice().sort((left, right) => {
      const a = books.find(book => book.id === left.dataset.bookId);
      const b = books.find(book => book.id === right.dataset.bookId);
      if (sort?.value === 'title') return a.title.localeCompare(b.title, 'zh-CN');
      if (sort?.value === 'recent') {
        const delta = time(snapshots.get(b.id)?.lastRead?.updatedAt) - time(snapshots.get(a.id)?.lastRead?.updatedAt);
        if (delta) return delta;
        if (a.status !== b.status) return a.status === 'ready' ? -1 : 1;
      }
      return initialOrder.get(a.id) - initialOrder.get(b.id);
    });
    ordered.forEach(card => bookList.append(card.closest('li')));
    clear.hidden = !search.value;
    byId('shelf-empty').hidden = shown !== 0;
    const results = byId('shelf-results');
    results.hidden = !query && filter === 'all';
    results.textContent = `显示 ${shown} / ${books.length} 项`;
    document.querySelectorAll('[data-shelf-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.shelfFilter === filter)));
  }

  function noteCard({book, record}) {
    const article = make('article', 'hub-note');
    article.dataset.noteColor = record.color;
    const meta = make('div', 'hub-note-meta');
    meta.append(link(book.title + ' · ' + recordPlace(book, record), recordHref(book, record, true)), make('span', '', displayDate(record.updatedAt || record.createdAt)));
    article.append(meta);
    if (record.quote) article.append(make('blockquote', '', record.quote));
    if (record.note) article.append(make('p', 'hub-note-thought', record.note));
    const actions = make('div', 'hub-note-actions');
    actions.append(link('返回原文', recordHref(book, record, true)), link('编辑笔记', base(book) + 'notes.html?edit=' + encodeURIComponent(record.id)));
    article.append(actions);
    return article;
  }

  function bookmarkCard({book, record}) {
    const article = make('article', 'hub-bookmark');
    const copy = make('div', 'hub-record-copy');
    const heading = make('h3');
    heading.append(link(record.title || recordPlace(book, record), recordHref(book, record)));
    copy.append(heading, make('p', '', book.title + ' · ' + recordPlace(book, record) + ' · ' + displayDate(record.createdAt)));
    article.append(copy, link('查看书签', base(book) + 'bookmarks.html', 'hub-record-action'));
    return article;
  }

  function reviewCard({book, record}) {
    const article = make('article', 'hub-study-item');
    const copy = make('div', 'hub-record-copy');
    const destination = base(book) + 'review.html?focus=' + encodeURIComponent(record.id);
    const heading = make('h3');
    heading.append(link(record.prompt, destination));
    copy.append(heading, make('p', '', book.title + ' · ' + recordPlace(book, record) + ' · ' + (record.dueDate < today() ? '已到复习日期' : '今天复习')));
    article.append(copy, link('开始回想', destination, 'hub-record-action'));
    return article;
  }

  function practiceCard({book, record}) {
    const article = make('article', 'hub-study-item');
    const copy = make('div', 'hub-record-copy');
    const logs = items(snapshots.get(book.id), 'practiceLogs').filter(log => log.practiceId === record.id);
    const destination = base(book) + 'practice.html?focus=' + encodeURIComponent(record.id);
    const heading = make('h3');
    heading.append(link(record.title, destination));
    copy.append(heading, make('p', '', book.title + ' · ' + (record.status === 'completed' ? '已完成' : '进行中') + ' · ' + logs.length + ' 次记录'));
    if (record.description) copy.append(make('p', 'hub-record-note', record.description));
    article.append(copy, link('查看练习', destination, 'hub-record-action'));
    return article;
  }

  function renderHub() {
    if (mode === 'shelf') return;
    const notes = allRecords('annotations').sort(newFirst);
    const bookmarks = allRecords('bookmarks').sort(newFirst);
    const reviews = allRecords('reviewItems');
    const due = reviews.filter(item => item.record.status === 'active' && item.record.dueDate <= today()).sort((a,b) => a.record.dueDate.localeCompare(b.record.dueDate) || newFirst(a,b));
    const practice = allRecords('practiceItems').sort((a,b) => (a.record.status === 'completed') - (b.record.status === 'completed') || newFirst(a,b));
    const activeGoals = practice.filter(item => item.record.status === 'active').length;
    const tabCounts = { notes: notes.length, bookmarks: bookmarks.length, review: due.length, practice: activeGoals };
    document.querySelectorAll('[data-hub-tab-count]').forEach(node => {
      node.textContent = String(tabCounts[node.dataset.hubTabCount] || 0);
      node.hidden = unavailable.length > 0;
    });
    setText('hub-total', unavailable.length ? '部分本地记录暂不可用' : mode === 'notes' ? `${notes.length} 条笔记 · ${bookmarks.length} 枚书签` : `${due.length} 条待复习 · ${activeGoals} 个进行中目标`);
    cards.forEach(card => {
      const book = ready.find(item => item.id === card.dataset.bookId);
      if (!book) return;
      const data = snapshots.get(book.id);
      const counts = card.querySelector('[data-hub-counts]');
      if (!data) counts.textContent = '本地记录暂不可用';
      else if (mode === 'notes') counts.textContent = items(data, 'annotations').length + ' 条笔记 · ' + items(data, 'bookmarks').length + ' 枚书签';
      else if (selectedTab === 'review') counts.textContent = dueItems(data).length + ' 条待复习 · ' + items(data, 'reviewItems').length + ' 张复习卡片';
      else counts.textContent = items(data, 'practiceItems').filter(record => record.status === 'active').length + ' 个进行中目标 · ' + items(data, 'practiceLogs').length + ' 次记录';
      const page = selectedTab === 'notes' ? 'notes.html' : selectedTab === 'bookmarks' ? 'bookmarks.html' : selectedTab === 'practice' ? 'practice.html' : 'review.html';
      const headingLink = card.querySelector('h2 a');
      headingLink.href = base(book) + page;
      const primary = card.querySelector('[data-hub-primary]');
      const secondary = card.querySelector('[data-hub-secondary]');
      if (primary) {
        primary.href = base(book) + page;
        primary.querySelector('span').textContent = selectedTab === 'notes' ? '查看笔记' : selectedTab === 'bookmarks' ? '查看书签' : selectedTab === 'practice' ? '打开练习' : '开始复习';
      }
      if (secondary) {
        secondary.href = base(book) + (selectedTab === 'notes' ? 'bookmarks.html' : selectedTab === 'bookmarks' ? 'notes.html' : selectedTab === 'practice' ? 'review.html' : 'practice.html');
        secondary.textContent = selectedTab === 'notes' ? '书签' : selectedTab === 'bookmarks' ? '笔记' : selectedTab === 'practice' ? '复习清单' : '练习记录';
      }
    });
    const content = {
      notes: {records:notes, title:'最近留下的想法', heading:'从一本书里，找回那些想法。', description:'选择书籍，查看、编辑笔记或回到原文。', emptyTitle:'从第一条笔记开始', emptyText:'阅读时选中喜欢的句子，写下自己的理解。', render:noteCard},
      bookmarks: {records:bookmarks, title:'想再读一次的地方', heading:'为想再读的地方，留一枚书签。', description:'打开书签回到原文；在各书页面管理它们。', emptyTitle:'还没有留下书签', emptyText:'在阅读页为当前小节添加书签，下次就能直接回来。', render:bookmarkCard},
      review: {records:due, title:'现在可以回想的内容', heading:'先试着回想，再打开答案。', description:'复习卡片保留在各本书中；按你设置的日期出现在这里。', emptyTitle:reviews.length ? '今天没有待复习内容' : '从第一张复习卡片开始', emptyText:reviews.length ? '你仍可以进入各书的复习清单，查看已掌握和稍后复习的内容。' : '阅读时，把想记住的小节、书签或笔记加入复习清单。', render:reviewCard},
      practice: {records:practice, title:'我的练习目标', heading:'从一个小小的行动开始。', description:'目标与心得由你记录，完成状态也由你确认。', emptyTitle:'给理解一次实践的机会', emptyText:'进入一本书的练习页，定下目标，记录一次真实的尝试。', render:practiceCard}
    }[selectedTab];
    setText('hub-section-title', content.heading);
    setText('hub-section-description', content.description);
    setText('hub-recent-title', content.title);
    const selected = content.records.slice(0,8);
    byId('hub-recent-list').replaceChildren(...selected.map(content.render));
    byId('hub-recent').hidden = selected.length === 0;
    setText('hub-recent-summary', content.records.length > selected.length ? `展示 ${selected.length} / ${content.records.length} 条` : `${selected.length} 条`);
    byId('hub-empty').hidden = selected.length > 0;
    setText('hub-empty-title', unavailable.length && !selected.length ? '本地记录暂时无法读取' : content.emptyTitle);
    setText('hub-empty-description', unavailable.length && !selected.length ? '可以打开书籍继续阅读；请在各书的数据页检查记录或恢复已有备份。' : content.emptyText);
    document.querySelectorAll('[data-hub-tab]').forEach(tab => {
      const active = tab.dataset.hubTab === selectedTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    const panel = byId('hub-panel');
    if (panel) panel.setAttribute('aria-labelledby', 'hub-tab-' + selectedTab);
  }

  function refresh(force = false) {
    const failed = [];
    ready.forEach(book => {
      const store = stores.get(book.id);
      try {
        if (!store) throw new Error('Store unavailable');
        store.refresh();
        if (!store.status().persistent) throw new Error('Records unavailable');
        snapshots.set(book.id, store.snapshot());
      } catch (_) {
        snapshots.delete(book.id);
        failed.push(book.title);
      }
    });
    unavailable = failed;
    const nextSignature = JSON.stringify([Array.from(snapshots), unavailable, today()]);
    if (!force && nextSignature === signature) return;
    signature = nextSignature;
    if (warning) {
      warning.hidden = unavailable.length === 0;
      warning.textContent = unavailable.length ? `暂时无法读取《${unavailable.join('》《')}》的本地记录，书籍正文仍可打开。可在各书的数据页检查记录或恢复已有备份。` : '';
    }
    const recent = ready.map(book => validRecent(book, snapshots.get(book.id))).filter(Boolean).sort((a,b) => time(b.record.updatedAt) - time(a.record.updatedAt))[0];
    const due = Array.from(snapshots.values()).reduce((total, data) => total + dueItems(data).length, 0);
    renderNavigation(recent, due);
    if (mode === 'shelf') {
      cards.forEach(card => { const book = ready.find(item => item.id === card.dataset.bookId); if (book) renderBookProgress(book, card); });
      renderFeatured(recent);
      renderMemory();
      renderFilter();
    } else renderHub();
  }

  if (search) {
    const compact = window.matchMedia('(max-width: 760px)');
    const searchTrigger = document.querySelector('.shelf-search-trigger');
    const searchClose = byId('shelf-search-close');
    let searchOpen = Boolean(search.value);
    document.body.classList.add('shelf-search-ready');
    function updateSearchDisclosure() {
      const expanded = !compact.matches || searchOpen || Boolean(search.value);
      document.body.classList.toggle('shelf-search-open', expanded);
      searchTrigger?.setAttribute('aria-expanded', String(expanded));
    }
    function openSearch() {
      searchOpen = true;
      updateSearchDisclosure();
      search.scrollIntoView({ block: 'center', behavior: 'instant' });
      search.focus({ preventScroll: true });
    }
    function closeSearch() {
      search.value = '';
      searchOpen = false;
      renderFilter();
      updateSearchDisclosure();
      searchTrigger?.focus();
    }
    search.addEventListener('input', renderFilter);
    clear.addEventListener('click', () => { search.value = ''; renderFilter(); search.focus(); });
    searchClose?.addEventListener('click', closeSearch);
    search.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !event.isComposing && compact.matches) {
        event.preventDefault();
        closeSearch();
      }
    });
    compact.addEventListener('change', () => {
      if (byId('shelf-controls')?.contains(document.activeElement)) searchOpen = true;
      updateSearchDisclosure();
    });
    // Opening through the shared keyboard shortcut uses the same disclosure.
    search.addEventListener('reader:open-search', openSearch);
    updateSearchDisclosure();
    sort.addEventListener('change', renderFilter);
    document.querySelectorAll('[data-shelf-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.shelfFilter; renderFilter(); }));
    byId('shelf-reset').addEventListener('click', () => { filter = 'all'; search.value = ''; renderFilter(); search.focus(); });
    document.querySelectorAll('[data-shelf-view]').forEach(button => button.addEventListener('click', () => {
      const list = button.dataset.shelfView === 'list';
      bookList.classList.toggle('is-list', list);
      document.querySelectorAll('[data-shelf-view]').forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    }));
    document.querySelector('.shelf-search-trigger')?.addEventListener('click', event => {
      event.preventDefault();
      openSearch();
    });
  }
  const tabs = Array.from(document.querySelectorAll('[data-hub-tab]'));
  tabs.forEach((tab,index) => {
    tab.id = 'hub-tab-' + tab.dataset.hubTab;
    tab.setAttribute('aria-controls', 'hub-panel');
    tab.addEventListener('click', () => {
      selectedTab = tab.dataset.hubTab;
      const url = new URL(location.href);
      url.searchParams.set('tab', selectedTab);
      // Keep the selected view in this history entry, including after a reload.
      try { history.replaceState(history.state, '', url); } catch (_) { /* file:// may restrict history writes. */ }
      renderHub();
    });
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    });
  });
  window.addEventListener('storage', event => { if (!event.key || Array.from(stores.values()).some(store => store.key === event.key)) refresh(); });
  window.addEventListener('pageshow', () => refresh());
  window.addEventListener('popstate', () => { selectedTab = tabFromURL(); if (mode !== 'shelf') renderHub(); });
  window.addEventListener('reader:state-changed', () => refresh());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); });
  // Keep local-calendar due dates correct if an index remains open overnight.
  const midnight = new Date();
  midnight.setHours(24,0,1,0);
  setTimeout(() => refresh(), Math.max(1000, midnight.getTime() - Date.now()));
  refresh(true);
})();
