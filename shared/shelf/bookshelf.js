/* The shelf reads the same per-book records as the reader. It never writes them. */
(() => {
  'use strict';
  const source = document.getElementById('bookshelf-data');
  if (!source) return;
  let books;
  try { books = JSON.parse(source.textContent).books; } catch (_) { return; }
  const search = document.getElementById('shelf-search');
  const clear = document.getElementById('shelf-search-clear');
  const results = document.getElementById('shelf-results');
  const empty = document.getElementById('shelf-empty');
  const warning = document.getElementById('shelf-storage-notice');
  const cards = Array.from(document.querySelectorAll('[data-book-id]'));
  const stores = new Map();
  let filter = 'all';
  document.getElementById('shelf-controls').hidden = false;
  const normalize = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  if (window.ReaderStore) books.filter(book => book.status === 'ready').forEach(book => {
    try {
      stores.set(book.id, window.ReaderStore.create(book.catalogue, { bookId: book.id, title: book.title }));
    } catch (_) { /* A malformed record never hides a book's static reading link. */ }
  });
  function refreshProgress() {
    const unavailable = [];
    books.forEach(book => {
      const store = stores.get(book.id);
      const card = cards.find(item => item.dataset.bookId === book.id);
      if (!store || !card) return;
      store.refresh();
      const status = store.status();
      if (!status.persistent) unavailable.push(book.title);
      const data = store.snapshot();
      const reviewLink = card.querySelector('[data-book-review]');
      if (reviewLink) {
        const date = new Date();
        const today = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
        const due = (data.reviewItems || []).filter(item => item.status === 'active' && item.dueDate <= today).length;
        reviewLink.textContent = due ? '待复习 ' + due : '复习清单';
      }
      const recent = data.lastRead;
      const chapter = recent && book.catalogue.find(item => item.id === recent.chapterId);
      const section = chapter && chapter.sections.find(item => item.id === recent.sectionId);
      const numbered = book.catalogue.filter(item => (item.kind || (item.id === 'preface' ? 'preface' : 'chapter')) === 'chapter');
      const completed = numbered.filter(item => data.readState[item.id]?.completed).length;
      const summary = card.querySelector('[data-book-summary]');
      const detail = card.querySelector('[data-book-position]');
      const meter = card.querySelector('progress');
      const primary = card.querySelector('[data-book-start]');
      const other = book.catalogue.length - numbered.length;
      summary.textContent = numbered.length ? (completed ? `已读 ${completed} / ${numbered.length} 章` : `${numbered.length} 章`) + (other ? ` · 另有 ${other} 篇` : '') : `${other} 篇已收录`;
      if (chapter && section) {
        primary.href = './' + book.directory + '/' + chapter.href.replace(/^\.\//, '') + '?reader-resume=1#' + encodeURIComponent(recent.sectionId);
        primary.querySelector('span').textContent = '继续阅读';
        primary.setAttribute('aria-label', `继续阅读《${book.title}》${chapter.label}：${section.title}`);
        detail.textContent = `上次读到 ${chapter.label} · ${section.title} · 本篇 ${Math.round(recent.percent)}%`;
        detail.hidden = false;
        meter.value = recent.percent;
        meter.hidden = false;
        meter.setAttribute('aria-label', `${chapter.label}上次阅读进度`);
      } else {
        primary.href = './' + book.directory + '/' + book.catalogue[0].href.replace(/^\.\//, '');
        primary.querySelector('span').textContent = '开始阅读';
        primary.setAttribute('aria-label', `开始阅读《${book.title}》`);
        detail.hidden = true;
        meter.hidden = true;
      }
    });
    if (warning) {
      warning.hidden = unavailable.length === 0;
      warning.textContent = unavailable.length ? `暂时无法读取或保存《${unavailable.join('》《')}》的本地记录，书籍正文仍可正常打开。` : '';
    }
  }
  function renderFilter() {
    const query = normalize(search.value);
    let shown = 0;
    cards.forEach(card => {
      const book = books.find(item => item.id === card.dataset.bookId);
      const matches = (filter === 'all' || book.status === filter) && (!query || normalize([book.title, book.originalTitle, book.author, book.description].join(' ')).includes(query));
      card.closest('li').hidden = !matches;
      if (matches) shown += 1;
    });
    clear.hidden = !search.value;
    empty.hidden = shown !== 0;
    results.hidden = !query && filter === 'all';
    results.textContent = `显示 ${shown} / ${books.length} 项`;
    document.querySelectorAll('[data-shelf-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.shelfFilter === filter)));
  }
  search.addEventListener('input', renderFilter);
  clear.addEventListener('click', () => { search.value = ''; renderFilter(); search.focus(); });
  document.querySelectorAll('[data-shelf-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.shelfFilter; renderFilter(); }));
  document.getElementById('shelf-reset').addEventListener('click', () => { filter = 'all'; search.value = ''; renderFilter(); search.focus(); });
  window.addEventListener('storage', event => { if (!event.key || Array.from(stores.values()).some(store => store.key === event.key)) refreshProgress(); });
  window.addEventListener('pageshow', refreshProgress);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshProgress(); });
  refreshProgress();
  renderFilter();
})();
