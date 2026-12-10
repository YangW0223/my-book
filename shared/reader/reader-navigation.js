/* Applied in the head before first paint; kept in this shared source. */
(() => {
  const config = JSON.parse(document.getElementById('reader-config')?.textContent || '{}');
  window.ReaderConfig = Object.freeze(config);
  let theme = 'light';
  try {
    const data = JSON.parse(localStorage.getItem(config.bookId + ':reader:v1') || 'null');
    const saved = data?.bookId === config.bookId && [1, 2, 3].includes(data?.schemaVersion) ? data.preferences?.theme : null;
    if (['light', 'paper', 'dark', 'system'].includes(saved)) theme = saved;
  } catch (_) { /* Storage and malformed records never block reading. */ }
  document.documentElement.dataset.readerTheme = theme === 'system'
    ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme;
})();
/* reader-theme-init:end */

(() => {
  'use strict';

  const body = document.body;
  const nav = document.getElementById('book-nav');
  if (!body || !nav || body.classList.contains('site-shell')) return;

  const toggle = document.getElementById('book-nav-toggle');
  const close = document.getElementById('book-nav-close');
  const backdrop = document.getElementById('book-nav-backdrop');
  const search = document.getElementById('book-nav-search');
  const clear = document.getElementById('book-nav-clear');
  const empty = document.getElementById('book-nav-empty');
  const status = document.getElementById('book-nav-status');
  const tree = document.getElementById('book-nav-tree');
  const collapseAll = document.getElementById('book-nav-collapse-all');
  const locate = document.getElementById('book-nav-locate');
  const navScroll = document.getElementById('book-nav-scroll');
  const article = document.querySelector('article.reader');
  const progress = document.getElementById('reader-progress');
  const progressValue = document.getElementById('reader-progress-value');
  const mobile = window.matchMedia('(max-width: 900px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = window.ReaderConfig.bookId + ':nav-collapsed';
  const initialInert = new Map();

  let desktopCollapsed = false;
  let mobileOpen = false;
  let openingTrigger = null;
  let queryActive = false;
  let activeId = '';
  let animationFrame = 0;
  let focusRequestVersion = 0;

  try {
    desktopCollapsed = window.localStorage.getItem(storageKey) === 'true';
  } catch (_) {
    // The book also works from file:// and when browser storage is unavailable.
  }

  function normalize(value) {
    return String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  }

  const chapters = tree ? Array.from(tree.children)
    .filter(element => element.matches('.book-chapter'))
    .map(element => {
      const button = element.querySelector('.chapter-expander');
      const list = element.querySelector('.book-sections');
      const id = element.dataset.chapterId || '';
      const label = element.dataset.chapterLabel || '';
      const title = element.dataset.chapterTitle || '';
      const number = id.match(/(?:^|[-_])(\d+)$/);
      const numberAliases = number
        ? ` ${Number(number[1])} ${String(Number(number[1])).padStart(2, '0')} 第${Number(number[1])}章 ${Number(number[1])}章 chapter ${Number(number[1])}`
        : '';
      const chapterText = normalize(`${label} ${title} ${id}${numberAliases}`);
      let parentSection = null;
      const sections = Array.from(element.querySelectorAll('.book-section-item')).map(sectionElement => {
        const sectionTitle = normalize(sectionElement.dataset.sectionTitle || sectionElement.textContent);
        const parent = sectionElement.classList.contains('section-level-2') ? parentSection : null;
        const section = {
          element: sectionElement,
          title: sectionTitle,
          parent,
          text: normalize(`${chapterText} ${parent ? parent.title : ''} ${sectionTitle}`)
        };
        if (!parent) parentSection = section;
        return section;
      });
      return {
        element,
        id,
        label,
        button,
        list,
        chapterText,
        expanded: Boolean(list && (button ? button.getAttribute('aria-expanded') === 'true' : !list.hidden)),
        sections
      };
    }) : [];
  const currentChapter = chapters.find(chapter => chapter.element.dataset.current === 'true')
    || chapters.find(chapter => chapter.id === body.dataset.readerCurrent);

  function targetFor(link) {
    let id = link.dataset.sectionId;
    if (!id) {
      try {
        id = decodeURIComponent(link.hash.slice(1));
      } catch (_) {
        id = link.hash.slice(1);
      }
    }
    return id ? document.getElementById(id) : null;
  }

  const sectionLinks = Array.from(nav.querySelectorAll('a.toc-link'))
    .map(link => ({ link, target: targetFor(link) }))
    .filter(entry => entry.target)
    .sort((left, right) => {
      if (left.target === right.target) return 0;
      return left.target.compareDocumentPosition(right.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
  const localLinks = Array.from(nav.querySelectorAll('a[href^="#"]'))
    .map(link => ({ link, target: targetFor(link) }))
    .filter(entry => entry.target);

  function visible(element) {
    return Boolean(element && element.isConnected && !element.closest('[hidden], [inert]')
      && element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
  }

  function focusWithoutScrolling(element) {
    if (!element) return;
    element.focus({ preventScroll: true });
  }

  function sidebarVisible() {
    return mobile.matches ? mobileOpen : !desktopCollapsed;
  }

  function firstControl() {
    return visible(close) ? close : nav;
  }

  function renderSidebar() {
    const expanded = sidebarVisible();
    const drawerOpen = mobile.matches && mobileOpen;
    if (drawerOpen) {
      nav.setAttribute('role', 'dialog');
      nav.setAttribute('aria-modal', 'true');
    } else {
      nav.removeAttribute('role');
      nav.removeAttribute('aria-modal');
    }
    body.classList.toggle('nav-open', drawerOpen);
    body.classList.toggle('nav-collapsed', !mobile.matches && desktopCollapsed);
    nav.inert = !expanded;
    // Add-on controls may be created after navigation initializes. Cover every
    // current background sibling, preserving its previous inert state.
    Array.from(body.children).filter(element => element !== nav && element !== backdrop && !['SCRIPT', 'STYLE'].includes(element.tagName)).forEach(element => {
      if (!initialInert.has(element)) initialInert.set(element, element.inert);
      element.inert = drawerOpen ? true : initialInert.get(element);
    });
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', expanded ? '收起目录' : '打开目录');
      const label = toggle.querySelector('.nav-toggle-label');
      if (label) label.textContent = expanded && !mobile.matches ? '收起目录' : '目录';
    }
    if (close) close.setAttribute('aria-label', mobile.matches ? '关闭目录' : '收起目录');
  }

  function saveDesktopPreference() {
    try {
      window.localStorage.setItem(storageKey, String(desktopCollapsed));
    } catch (_) {
      // Persistence is optional; navigation never depends on it.
    }
  }

  function openSidebar(focusSearch = false) {
    // Flush the visible article before the mobile drawer locks its background.
    window.dispatchEvent(new Event('reader:before-navigation'));
    if (!sidebarVisible()) {
      const focused = document.activeElement;
      openingTrigger = focused && focused !== body && !nav.contains(focused) ? focused : toggle;
    }
    if (mobile.matches) {
      mobileOpen = true;
    } else {
      desktopCollapsed = false;
      saveDesktopPreference();
    }
    renderSidebar();
    const target = focusSearch && search ? search : close || nav;
    const requestVersion = ++focusRequestVersion;
    const previousFocus = document.activeElement;
    const tryFocus = () => {
      const focused = document.activeElement;
      if (requestVersion !== focusRequestVersion || !sidebarVisible() || nav.inert
          || (focused !== previousFocus && focused !== body && focused !== document.documentElement && focused !== target)) return true;
      focusWithoutScrolling(target);
      return document.activeElement === target;
    };
    // visibility transitions can reject focus at t=0; retry after a paint.
    if (!tryFocus()) window.requestAnimationFrame(() => {
      if (!tryFocus()) window.requestAnimationFrame(tryFocus);
    });
  }

  function closeSidebar(returnFocus = true) {
    focusRequestVersion += 1;
    if (mobile.matches) {
      mobileOpen = false;
    } else {
      desktopCollapsed = true;
      saveDesktopPreference();
    }
    renderSidebar();
    if (returnFocus) {
      const destination = visible(openingTrigger) && !openingTrigger.disabled ? openingTrigger : toggle;
      focusWithoutScrolling(destination);
    }
  }

  function renderTree() {
    const tokens = normalize(search ? search.value : '').split(' ').filter(Boolean);
    queryActive = tokens.length > 0;
    body.classList.toggle('nav-searching', queryActive);
    nav.classList.toggle('nav-searching', queryActive);
    if (clear) clear.hidden = !search || !search.value;
    let matchingChapters = 0;

    chapters.forEach(chapter => {
      const chapterMatch = tokens.every(token => chapter.chapterText.includes(token));
      const shownSections = new Set(chapter.sections.filter(section =>
        !queryActive || chapterMatch || tokens.every(token => section.text.includes(token))));
      // Flat h3 entries retain their preceding h2 as useful result context.
      shownSections.forEach(section => { if (section.parent) shownSections.add(section.parent); });
      chapter.sections.forEach(section => {
        section.element.hidden = !shownSections.has(section);
      });
      const matchingSections = shownSections.size;
      const matches = !queryActive || chapterMatch || matchingSections > 0;
      chapter.element.hidden = !matches;
      if (matches) matchingChapters += 1;
      const expanded = queryActive ? matches && matchingSections > 0 : chapter.expanded;
      if (chapter.list) chapter.list.hidden = !expanded;
      if (chapter.button) {
        chapter.button.hidden = queryActive;
        chapter.button.setAttribute('aria-expanded', String(expanded));
        chapter.button.setAttribute('aria-label', `${expanded ? '收起' : '展开'}${chapter.label}小节`);
      }
    });

    if (collapseAll) {
      const available = !queryActive && chapters.some(chapter => chapter.list && chapter.expanded);
      collapseAll.hidden = !available;
      collapseAll.disabled = !available;
    }
    if (empty) empty.hidden = !queryActive || matchingChapters !== 0;
    if (status) {
      status.textContent = !queryActive ? '按原书顺序'
        : matchingChapters ? `匹配 ${matchingChapters} 篇`
          : '没有匹配的章节或小节';
    }
  }

  function repairHiddenFocus() {
    const focused = document.activeElement;
    if (!focused || !nav.contains(focused) || visible(focused) && !focused.disabled) return;
    const chapter = chapters.find(item => item.element.contains(focused)) || currentChapter;
    focusWithoutScrolling(chapter && chapter.element.querySelector('.book-chapter-link') || firstControl());
  }

  function clearSearch(focusSearch = false) {
    if (search) search.value = '';
    renderTree();
    if (focusSearch && search) focusWithoutScrolling(search);
    else repairHiddenFocus();
  }

  function updateReadingState() {
    animationFrame = 0;
    const root = document.documentElement;
    const y = window.scrollY || root.scrollTop || 0;
    const viewportHeight = window.innerHeight || root.clientHeight;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const documentHeight = Math.max(root.scrollHeight, body.scrollHeight);

    if (sectionLinks.length) {
      let current = sectionLinks[0];
      sectionLinks.forEach(entry => {
        const margin = parseFloat(getComputedStyle(entry.target).scrollMarginTop) || 0;
        if (entry.target.getBoundingClientRect().top <= padding + margin + 2) current = entry;
      });
      if (documentHeight > viewportHeight + 3 && y + viewportHeight >= documentHeight - 3) {
        current = sectionLinks[sectionLinks.length - 1];
      }
      const nextId = current.target.id;
      if (nextId !== activeId) {
        activeId = nextId;
        sectionLinks.forEach(entry => {
          const active = entry.target.id === activeId;
          entry.link.classList.toggle('is-active', active);
          if (active) entry.link.setAttribute('aria-current', 'location');
          else entry.link.removeAttribute('aria-current');
        });
        window.dispatchEvent(new CustomEvent('reader:section-changed', { detail: { sectionId: activeId } }));
      }
    }

    if (article) {
      const rect = article.getBoundingClientRect();
      const start = Math.max(0, y + rect.top - padding);
      const end = Math.max(start, y + rect.bottom - viewportHeight);
      const fraction = end > start ? (y - start) / (end - start) : rect.bottom <= viewportHeight ? 1 : 0;
      const percent = Math.round(Math.min(1, Math.max(0, fraction)) * 100);
      body.style.setProperty('--read-progress', `${percent}%`);
      if (progress) {
        progress.max = 100;
        progress.value = percent;
        progress.setAttribute('aria-valuetext', `已阅读 ${percent}%`);
      }
      if (progressValue) progressValue.textContent = `${percent}%`;
    }
  }

  function scheduleReadingUpdate() {
    if (!animationFrame) animationFrame = window.requestAnimationFrame(updateReadingState);
  }

  function focusReadingTarget(target) {
    const hadTabindex = target.hasAttribute('tabindex');
    if (!hadTabindex) {
      target.setAttribute('tabindex', '-1');
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    focusWithoutScrolling(target);
  }

  if (toggle) toggle.addEventListener('click', () => {
    if (sidebarVisible()) closeSidebar();
    else openSidebar();
  });
  if (close) close.addEventListener('click', () => closeSidebar());
  if (backdrop) backdrop.addEventListener('click', () => {
    if (mobile.matches && mobileOpen) closeSidebar();
  });
  if (search) {
    search.addEventListener('input', renderTree);
    search.addEventListener('search', renderTree);
  }
  if (clear) clear.addEventListener('click', () => clearSearch(true));
  if (empty) empty.querySelectorAll('[data-clear-search]').forEach(button => {
    button.addEventListener('click', () => clearSearch(true));
  });
  if (tree) tree.addEventListener('click', event => {
    const button = event.target.closest('[data-expand-chapter]');
    if (!button || !tree.contains(button) || queryActive) return;
    const chapter = chapters.find(item => item.id === button.dataset.expandChapter);
    if (!chapter || !chapter.list) return;
    chapter.expanded = !chapter.expanded;
    renderTree();
  });
  if (collapseAll) collapseAll.addEventListener('click', () => {
    chapters.forEach(chapter => { chapter.expanded = false; });
    renderTree();
    repairHiddenFocus();
  });

  localLinks.forEach(({ link, target }) => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (mobile.matches && mobileOpen) closeSidebar(false);
      focusReadingTarget(target);
      scheduleReadingUpdate();
      // Do not preventDefault: native hash navigation and browser history stay intact.
    });
  });

  if (locate) {
    locate.disabled = !currentChapter || !sectionLinks.length;
    locate.addEventListener('click', () => {
      if (!currentChapter || !sectionLinks.length) return;
      if (search && search.value) clearSearch();
      currentChapter.expanded = true;
      renderTree();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      updateReadingState();
      const entry = sectionLinks.find(item => item.target.id === activeId) || sectionLinks[0];
      window.requestAnimationFrame(() => {
        if (!navScroll || !entry) return;
        const container = navScroll.getBoundingClientRect();
        const item = entry.link.getBoundingClientRect();
        const targetTop = navScroll.scrollTop + item.top - container.top - (navScroll.clientHeight - item.height) / 2;
        const top = Math.max(0, Math.min(navScroll.scrollHeight - navScroll.clientHeight, targetTop));
        navScroll.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      });
    });
  }

  function editable(element) {
    return document.designMode === 'on' || Boolean(element && element.closest
      && element.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="searchbox"]'));
  }

  function focusableControls() {
    return Array.from(nav.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]'))
      .filter(element => element.tabIndex >= 0 && !element.disabled && visible(element));
  }

  // A newer user action always takes precedence over deferred opening focus.
  document.addEventListener('pointerdown', () => { focusRequestVersion += 1; }, { capture: true, passive: true });
  document.addEventListener('keydown', () => { focusRequestVersion += 1; }, { capture: true });

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing) return;
    if (event.key === 'Escape' && body.classList.contains('reader-settings-open') && !mobileOpen) return;
    if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && !editable(event.target)) {
      event.preventDefault();
      openSidebar(true);
      return;
    }
    if (event.key === 'Escape' && sidebarVisible()) {
      if (search && search.value) {
        event.preventDefault();
        clearSearch();
      } else if (mobile.matches && mobileOpen) {
        event.preventDefault();
        closeSidebar();
      }
      return;
    }
    if (event.key !== 'Tab' || event.metaKey || event.ctrlKey || event.altKey || !mobile.matches || !mobileOpen) return;
    const controls = focusableControls();
    const first = controls[0];
    const last = controls[controls.length - 1];
    const focused = document.activeElement;
    if (!first) {
      event.preventDefault();
      focusWithoutScrolling(nav);
    } else if (event.shiftKey && (focused === first || !controls.includes(focused))) {
      event.preventDefault();
      focusWithoutScrolling(last);
    } else if (!event.shiftKey && (focused === last || !controls.includes(focused))) {
      event.preventDefault();
      focusWithoutScrolling(first);
    }
  });

  document.addEventListener('focusin', event => {
    if (mobile.matches && mobileOpen && !nav.contains(event.target)) focusWithoutScrolling(firstControl());
  });

  function handleBreakpoint() {
    focusRequestVersion += 1;
    const focused = document.activeElement;
    const focusedInside = nav.contains(focused);
    mobileOpen = false;
    renderSidebar();
    if (!sidebarVisible() && focusedInside) focusWithoutScrolling(toggle);
    else if (!mobile.matches && sidebarVisible() && focused === toggle) focusWithoutScrolling(firstControl());
    scheduleReadingUpdate();
  }
  if (mobile.addEventListener) mobile.addEventListener('change', handleBreakpoint);
  else mobile.addListener(handleBreakpoint);

  window.addEventListener('scroll', scheduleReadingUpdate, { passive: true });
  window.addEventListener('resize', scheduleReadingUpdate, { passive: true });
  window.addEventListener('hashchange', scheduleReadingUpdate);
  window.addEventListener('load', scheduleReadingUpdate);
  window.addEventListener('pageshow', scheduleReadingUpdate);
  if (article && 'ResizeObserver' in window) new ResizeObserver(scheduleReadingUpdate).observe(article);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleReadingUpdate);

  renderTree();
  renderSidebar();
  scheduleReadingUpdate();
})();

/* Personal reading tools. All data stays in this browser or an exported backup. */
(() => {
  'use strict';


  const body = document.body;
  const settingsPanel = document.getElementById('reader-settings-panel');
  const tree = document.getElementById('book-nav-tree');
  if (!body || !settingsPanel || !tree) return;
  const article = document.querySelector('article.reader');
  const catalogue = Array.from(tree.querySelectorAll('.book-chapter')).map(item => ({
    id: item.dataset.chapterId,
    kind: item.dataset.chapterKind || (item.dataset.chapterId === 'preface' ? 'preface' : 'chapter'),
    label: item.dataset.chapterLabel,
    title: item.dataset.chapterTitle,
    href: item.dataset.chapterHref,
    sections: Array.from(item.querySelectorAll('.book-section-link')).map(link => ({
      id: link.dataset.sectionId,
      title: link.textContent.trim()
    }))
  }));
  const chapterMap = new Map(catalogue.map(chapter => [chapter.id, chapter]));
  const current = chapterMap.get(body.dataset.readerCurrent);
  const config = window.ReaderConfig;
  const store = window.ReaderStore.create(catalogue, {bookId: config.bookId, title: config.title});
  const sectionTargets = current ? current.sections.map(section => ({ ...section, target: document.getElementById(section.id) })).filter(section => section.target) : [];
  const savedAtOpen = current ? store.snapshot().progress[current.id] : null;
  const homeStart = document.getElementById('reader-start-reading');
  const startHref = homeStart ? homeStart.getAttribute('href') : '';
  const startText = homeStart ? homeStart.textContent : '';
  const returnHint = document.getElementById('reader-return-hint');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = store.key;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const compactSettings = window.matchMedia('(max-width: 1200px)');
  const settingsTabs = Array.from(settingsPanel.querySelectorAll('[data-reader-settings-tab]'));
  const topbar = document.querySelector('.reader-topbar');
  const root = document.documentElement;
  const originalScrollPadding = root.style.getPropertyValue('scroll-padding-top');
  const originalScrollPaddingPriority = root.style.getPropertyPriority('scroll-padding-top');
  const editor = document.getElementById('reader-bookmark-editor');
  const editorHome = editor?.parentElement;
  const nameInput = document.getElementById('reader-bookmark-name');
  const bookmarkList = document.getElementById('reader-bookmark-list');
  const bookmarkSearch = document.getElementById('reader-bookmark-search');
  const bookmarkChapter = document.getElementById('reader-bookmark-chapter');
  const bookmarkSort = document.getElementById('reader-bookmark-sort');
  const importFile = document.getElementById('reader-import-file');
  let opener = null;
  let settingsResizeFrame = 0;
  let editingBookmarkId = '';
  let pendingImport = null;
  let pendingClear = '';
  let notifyTimer = 0;
  let saveTimer = 0;
  let initialVisitTimer = 0;
  let readingEngaged = false;
  let progressDirty = false;
  let restorePending = false;
  let suppressScrollUntil = 0;
  let lastProgressSignature = '';
  let warnedAboutStorage = false;
  let interactionVersion = 0;
  let importVersion = 0;
  let catalogueFilter = 'all';

  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function focus(element) {
    if (element && element.isConnected && !element.closest('[hidden], [inert]') && element.getClientRects().length) element.focus({ preventScroll: true });
  }

  function isoDate(value) {
    return value ? new Date(value).toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
  }

  function sectionName(chapter, id) {
    return chapter.sections.find(section => section.id === id)?.title || '本章开篇';
  }

  function notify(message, undo, actionLabel = '撤销') {
    window.clearTimeout(notifyTimer);
    const outside = document.getElementById('reader-toast');
    const inside = document.getElementById('reader-page-status');
    if (outside) outside.hidden = true;
    if (inside) inside.hidden = true;
    if (returnHint) returnHint.hidden = true;
    const target = outside || inside;
    if (!target) return;
    target.replaceChildren(make('span', '', message));
    if (undo) {
      const button = make('button', 'reader-button', actionLabel);
      button.type = 'button';
      button.addEventListener('click', () => {
        window.clearTimeout(notifyTimer);
        target.hidden = true;
        undo();
      }, { once: true });
      target.append(button);
    }
    target.hidden = false;
    notifyTimer = window.setTimeout(() => { target.hidden = true; }, undo ? 12000 : 7000);
  }

  function reportMutation(result, successMessage, undo) {
    renderPersonalState();
    renderStorageStatus();
    setupPersonalNavigation();
    const saved = result && result.saved;
    if (saved) notify(successMessage, undo);
    else notify('操作已在本页应用；当前浏览器无法保存，离开前请导出记录。', exportReadingData, '导出记录');
    return Boolean(saved);
  }

  function applyPreferences() {
    const preferences = store.snapshot().preferences;
    const theme = preferences.theme === 'system' ? (systemTheme.matches ? 'dark' : 'light') : preferences.theme;
    body.dataset.readerTheme = theme;
    document.documentElement.dataset.readerTheme = theme;
    body.dataset.readerFont = preferences.fontFamily;
    body.dataset.readerWidth = preferences.width;
    if (preferences.fontSize === 'default') body.style.removeProperty('--reader-user-font-size');
    else body.style.setProperty('--reader-user-font-size', preferences.fontSize + 'px');
    if (preferences.lineHeight === 'default') body.style.removeProperty('--reader-user-line-height');
    else body.style.setProperty('--reader-user-line-height', preferences.lineHeight === 'compact' ? '1.65' : '2.1');
    settingsPanel.querySelectorAll('[data-reader-preference]').forEach(button => {
      button.setAttribute('aria-pressed', String(preferences[button.dataset.readerPreference] === button.dataset.value));
    });
  }

  function applyPreferencesPreservingPosition() {
    preserveReadingLayout(applyPreferences);
  }

  function renderPersonalState() {
    const data = store.snapshot();
    if (homeStart) {
      const recent = data.lastRead;
      const chapter = recent && chapterMap.get(recent.chapterId);
      const detail = document.getElementById('reader-resume-detail');
      const title = document.getElementById('reader-resume-title');
      const kicker = document.getElementById('reader-resume-kicker');
      const meter = document.getElementById('reader-home-progress');
      const meterText = document.getElementById('reader-home-progress-text');
      if (chapter) {
        homeStart.href = chapter.href + '?reader-resume=1#' + encodeURIComponent(recent.sectionId);
        homeStart.textContent = '继续阅读 →';
        homeStart.setAttribute('aria-label', '继续阅读' + chapter.label + '：' + chapter.title);
        if (title) title.textContent = chapter.label + ' · ' + chapter.title;
        if (kicker) kicker.textContent = '继续上次阅读';
        if (detail) {
          detail.textContent = '上次读到：' + sectionName(chapter, recent.sectionId);
          detail.hidden = false;
        }
        if (meter) {
          meter.hidden = false;
          meter.value = Math.round(recent.percent);
          meter.setAttribute('aria-label', chapter.label + '上次阅读位置');
          meter.setAttribute('aria-valuetext', Math.round(recent.percent) + '%');
        }
        if (meterText) { meterText.hidden = false; meterText.textContent = '本篇 ' + Math.round(recent.percent) + '%'; }
      } else {
        homeStart.setAttribute('href', startHref);
        homeStart.textContent = startText;
        homeStart.removeAttribute('aria-label');
        if (title) title.textContent = '从' + catalogue[0].label + '开始';
        if (kicker) kicker.textContent = '开始阅读';
        if (detail) detail.hidden = true;
        if (meter) meter.hidden = true;
        if (meterText) meterText.hidden = true;
      }
    }
    document.querySelectorAll('[data-chapter-state]').forEach(element => {
      const id = element.dataset.chapterState;
      const completed = data.readState[id]?.completed;
      const started = Boolean(data.progress[id]);
      element.hidden = !completed && !started;
      element.textContent = completed ? '已读' : '阅读中 · ' + Math.round(data.progress[id]?.percent || 0) + '%';
      element.dataset.state = completed ? 'read' : 'reading';
    });
    document.querySelectorAll('.chapter-card').forEach(card => {
      const id = card.id === 'author-preface' ? 'preface' : card.id;
      card.dataset.readingState = data.readState[id]?.completed ? 'read' : data.progress[id] ? 'reading' : 'unread';
      card.classList.toggle('is-last-read', data.lastRead?.chapterId === id);
    });
    renderCatalogueFilter(data);
    const summary = document.getElementById('reader-book-summary');
    if (summary) {
      const numbered = catalogue.filter(chapter => chapter.kind === 'chapter');
      const count = numbered.filter(chapter => data.readState[chapter.id]?.completed).length;
      const other = catalogue.length - numbered.length;
      summary.textContent = numbered.length ? (count ? `已读 ${count} / ${numbered.length} 章` : `${numbered.length} 章`) + (other ? ` · 另有 ${other} 篇` : '') : `${other} 篇已收录`;
    }
    if (current) {
      const completed = Boolean(data.readState[current.id]?.completed);
      const button = document.querySelector('[data-reader-action="toggle-read"]');
      button.textContent = completed ? '取消已读标记' : '标记本篇已读';
      button.setAttribute('aria-pressed', String(completed));
      document.getElementById('reader-read-state-label').textContent = completed ? '这篇已标记为读完。需要时可以随时重读。' : '读完这一篇了吗？可手动记录你的阅读状态。';
    }
    updateQuickBookmark();
  }

  function renderCatalogueFilter(data = store.snapshot()) {
    const cards = Array.from(document.querySelectorAll('.chapter-card'));
    let shown = 0;
    cards.forEach(card => {
      const id = card.id === 'author-preface' ? 'preface' : card.id;
      const read = Boolean(data.readState[id]?.completed);
      const matches = catalogueFilter === 'all' || (catalogueFilter === 'read' ? read : !read);
      const item = card.closest('li') || card;
      item.hidden = !matches;
      if (matches) shown += 1;
    });
    document.querySelectorAll('.reader-catalogue-filters [data-catalogue-filter]').forEach(button => {
      const value = button.dataset.catalogueFilter;
      const count = catalogue.filter(chapter => value === 'all' || (value === 'read' ? Boolean(data.readState[chapter.id]?.completed) : !data.readState[chapter.id]?.completed)).length;
      button.setAttribute('aria-pressed', String(value === catalogueFilter));
      button.textContent = ({ all: '全部', unread: '未读', read: '已读' })[value] + ' ' + count;
    });
    const empty = document.getElementById('reader-catalogue-empty');
    if (empty) empty.hidden = shown > 0;
  }

  function updateQuickBookmark() {
    if (!current || !sectionTargets.length) return;
    const position = capturePosition();
    const saved = store.snapshot().bookmarks.some(bookmark => bookmark.chapterId === current.id && bookmark.sectionId === position.sectionId);
    document.querySelectorAll('[data-reader-action="toggle-bookmark"]').forEach(button => {
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', (saved ? '取消收藏' : '收藏') + '当前小节：' + sectionName(current, position.sectionId));
      button.title = saved ? '取消收藏当前小节' : '收藏当前小节';
      const label = button.querySelector('.reader-quick-bookmark-label');
      if (label) label.textContent = saved ? '已收藏' : button.classList.contains('reader-sidebar-bookmark') ? '收藏当前小节' : '收藏';
    });
  }

  function renderStorageStatus() {
    const status = store.status();
    const element = document.getElementById('reader-storage-status');
    if (!element) return;
    element.textContent = status.persistent ? '记录保存在此浏览器，不会上传。' : (status.message || '当前无法持久保存，记录仅在本次页面中有效。');
    if (location.protocol === 'file:') element.textContent += ' 本地 HTML 的记录可能按文件分开保存；需要跨章节共用记录时，请使用网站地址。';
    element.dataset.state = status.persistent ? 'saved' : 'unsaved';
    const lastExport = store.snapshot().lastExportAt;
    document.getElementById('reader-last-export').textContent = lastExport ? '最近导出：' + isoDate(lastExport) : '尚未导出备份。建议在积累书签或笔记后保存一份。';
  }

  function renderBookmarks() {
    if (!bookmarkList) return;
    stopEditingBookmark();
    const allBookmarks = store.snapshot().bookmarks;
    const normalize = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
    const query = normalize(bookmarkSearch.value).split(' ').filter(Boolean);
    const chapterFilter = bookmarkChapter.value;
    const bookmarks = allBookmarks.filter(bookmark => {
      if (chapterFilter !== 'all' && bookmark.chapterId !== chapterFilter) return false;
      const chapter = chapterMap.get(bookmark.chapterId);
      const text = normalize([bookmark.title, chapter.label, chapter.title, sectionName(chapter, bookmark.sectionId)].join(' '));
      return query.every(word => text.includes(word));
    });
    const order = bookmarkSort.value;
    const chapterOrder = new Map(catalogue.map((chapter, index) => [chapter.id, index]));
    bookmarks.sort((left, right) => {
      if (order === 'recent') return right.createdAt - left.createdAt;
      const chapterDiff = chapterOrder.get(left.chapterId) - chapterOrder.get(right.chapterId);
      if (chapterDiff) return chapterDiff;
      const sections = chapterMap.get(left.chapterId).sections;
      return sections.findIndex(section => section.id === left.sectionId) - sections.findIndex(section => section.id === right.sectionId);
    });
    bookmarkList.replaceChildren();
    bookmarks.forEach(bookmark => {
      const chapter = chapterMap.get(bookmark.chapterId);
      const item = make('li', 'reader-bookmark-item');
      item.dataset.bookmarkId = bookmark.id;
      const link = make('a', 'reader-bookmark-link', bookmark.title);
      link.href = chapter.href + '#' + encodeURIComponent(bookmark.sectionId);
      link.dataset.readerBookmarkLink = 'true';
      const meta = make('p', 'reader-bookmark-meta', chapter.label + ' · ' + sectionName(chapter, bookmark.sectionId));
      const actions = make('div', 'reader-bookmark-actions');
      for (const [action, text] of [['rename-bookmark', '改名'], ['remove-bookmark', '删除']]) {
        const button = make('button', 'reader-button', text);
        button.type = 'button';
        button.dataset.readerAction = action;
        button.dataset.bookmarkId = bookmark.id;
        button.setAttribute('aria-label', text + '书签：' + bookmark.title);
        actions.append(button);
      }
      item.append(link, meta, actions);
      bookmarkList.append(item);
    });
    document.getElementById('reader-bookmark-count').textContent = query.length || chapterFilter !== 'all' ? `找到 ${bookmarks.length} / ${allBookmarks.length} 条书签` : allBookmarks.length + ' 条书签';
    document.getElementById('reader-bookmark-empty').hidden = allBookmarks.length > 0;
    document.getElementById('reader-bookmark-no-results').hidden = allBookmarks.length === 0 || bookmarks.length > 0;
    document.getElementById('reader-bookmark-search-clear').hidden = !bookmarkSearch.value;
    window.dispatchEvent(new Event('reader:bookmarks-rendered'));
  }

  function updateReadingInsets() {
    const topbarHeight = topbar && getComputedStyle(topbar).position === 'sticky' ? Math.ceil(topbar.getBoundingClientRect().height) : 0;
    root.style.setProperty('--reader-topbar-height', topbarHeight + 'px');
    if (!settingsPanel.hidden && compactSettings.matches) {
      root.style.setProperty('scroll-padding-top', (topbarHeight + Math.ceil(settingsPanel.getBoundingClientRect().height) + 12) + 'px');
    } else if (topbarHeight) {
      root.style.setProperty('scroll-padding-top', (topbarHeight + 12) + 'px');
    } else if (originalScrollPadding) {
      root.style.setProperty('scroll-padding-top', originalScrollPadding, originalScrollPaddingPriority);
    } else {
      root.style.removeProperty('scroll-padding-top');
    }
  }

  function preserveReadingLayout(change) {
    const position = capturePosition();
    const headerY = sectionTargets.length && window.scrollY < Math.max(0, geometry(sectionTargets[0])) ? window.scrollY : null;
    change();
    updateReadingInsets();
    // Reflow synchronously so leaving the page never records an intermediate layout.
    restorePosition(position, false, headerY);
    updateQuickBookmark();
  }

  function selectSettingsCategory(name) {
    if (!['theme', 'size', 'layout'].includes(name)) return;
    preserveReadingLayout(() => {
      settingsPanel.dataset.activeSettings = name;
      settingsTabs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.readerSettingsTab === name)));
    });
  }

  function setSettingsOpen(open, trigger, returnFocus = true) {
    if (open === !settingsPanel.hidden) return;
    interactionVersion += 1;
    restorePending = false;
    if (open) {
      savePosition();
      opener = trigger || document.activeElement;
      if (body.classList.contains('nav-open')) document.getElementById('book-nav-close').click();
    }
    preserveReadingLayout(() => {
      settingsPanel.hidden = !open;
      body.classList.toggle('reader-settings-open', open);
      document.querySelectorAll('[data-reader-open="settings"]').forEach(button => {
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? '收起阅读设置' : '打开阅读设置');
      });
    });
    if (returnHint) returnHint.hidden = true;
    if (open) {
      focus(compactSettings.matches ? settingsTabs.find(button => button.getAttribute('aria-pressed') === 'true') : settingsPanel.querySelector('[data-reader-settings-close]'));
    } else if (returnFocus) {
      const usable = opener && !opener.closest('[hidden], [inert]') && opener.getClientRects().length;
      focus(usable ? opener : document.querySelector('.reader-tools-toggle'));
    }
  }

  function setupPersonalNavigation() {
    const requested = new URL(location.href).searchParams.get('from');
    const origin = requested === 'index' || chapterMap.has(requested) ? requested : 'index';
    const from = current ? current.id : body.dataset.readerCurrent === 'index' ? 'index' : origin;
    document.querySelectorAll('[data-reader-page]').forEach(link => {
      const file = {bookmarks:'./bookmarks.html', data:'./reading-data.html', notes:'./notes.html', search:'./search.html', review:'./review.html', practice:'./practice.html'}[link.dataset.readerPage];
      if (!file) return;
      link.setAttribute('href', file + '?from=' + encodeURIComponent(from));
      if (link.dataset.readerPage === body.dataset.readerCurrent) link.setAttribute('aria-current', 'page');
    });
    const back = document.getElementById('reader-personal-back');
    if (!back) return;
    const chapter = chapterMap.get(origin);
    if (!chapter) { back.href = './index.html'; back.textContent = '返回全书目录'; return; }
    const saved = store.snapshot().progress[chapter.id];
    back.href = chapter.href + (saved ? '?reader-resume=1#' + encodeURIComponent(saved.sectionId) : '');
    back.textContent = '返回阅读 · ' + chapter.label;
    back.setAttribute('aria-label', '返回阅读：' + chapter.label + ' · ' + chapter.title);
  }

  function geometry(section) {
    const root = document.documentElement;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(section.target).scrollMarginTop) || 0;
    return window.scrollY + section.target.getBoundingClientRect().top - padding - margin;
  }

  function capturePosition() {
    if (!current || !sectionTargets.length) return null;
    const y = window.scrollY || 0;
    let index = 0;
    sectionTargets.forEach((section, position) => { if (geometry(section) <= y + 2) index = position; });
    const section = sectionTargets[index];
    const start = Math.max(0, geometry(section));
    const lastScroll = Math.max(0, Math.max(document.documentElement.scrollHeight, body.scrollHeight) - innerHeight);
    const end = index + 1 < sectionTargets.length ? Math.max(start + 1, geometry(sectionTargets[index + 1])) : Math.max(start + 1, lastScroll);
    const fraction = Math.min(1, Math.max(0, (y - start) / (end - start)));
    const rect = article.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const articleStart = Math.max(0, y + rect.top - padding);
    const articleEnd = Math.max(articleStart, y + rect.bottom - innerHeight);
    const percent = articleEnd > articleStart ? Math.round(Math.min(1, Math.max(0, (y - articleStart) / (articleEnd - articleStart))) * 100) : rect.bottom <= innerHeight ? 100 : 0;
    return { sectionId: section.id, sectionFraction: fraction, percent };
  }

  function restorePosition(position, moveFocus = false, headerY = null) {
    if (!current || !position) return;
    const index = sectionTargets.findIndex(section => section.id === position.sectionId);
    if (index < 0) return;
    const section = sectionTargets[index];
    const start = Math.max(0, geometry(section));
    const lastScroll = Math.max(0, Math.max(document.documentElement.scrollHeight, body.scrollHeight) - innerHeight);
    const end = index + 1 < sectionTargets.length ? Math.max(start + 1, geometry(sectionTargets[index + 1])) : Math.max(start + 1, lastScroll);
    const top = headerY !== null ? Math.min(lastScroll, headerY) : Math.min(lastScroll, start + (end - start) * Math.min(1, Math.max(0, position.sectionFraction || 0)));
    const root = document.documentElement;
    const previous = root.style.getPropertyValue('scroll-behavior');
    const priority = root.style.getPropertyPriority('scroll-behavior');
    suppressScrollUntil = performance.now() + 350;
    root.style.setProperty('scroll-behavior', 'auto', 'important');
    window.scrollTo({ top, behavior: 'auto' });
    requestAnimationFrame(() => {
      if (previous) root.style.setProperty('scroll-behavior', previous, priority);
      else root.style.removeProperty('scroll-behavior');
    });
    if (moveFocus) {
      const alreadyFocusable = section.target.hasAttribute('tabindex');
      if (!alreadyFocusable) {
        section.target.tabIndex = -1;
        section.target.addEventListener('blur', () => section.target.removeAttribute('tabindex'), { once: true });
      }
      focus(section.target);
    }
    if (returnHint) returnHint.hidden = true;
  }

  function savePosition(force = false, allowDrawer = false) {
    window.clearTimeout(saveTimer);
    saveTimer = 0;
    if (!current || !article || (!force && !progressDirty) || restorePending || (!allowDrawer && body.classList.contains('nav-open'))) return;
    const position = capturePosition();
    const signature = JSON.stringify([position.sectionId, Math.round(position.sectionFraction * 10000), position.percent]);
    progressDirty = false;
    if (!force && signature === lastProgressSignature) return;
    lastProgressSignature = signature;
    const result = store.saveProgress(current.id, position);
    renderPersonalState();
    if (!result.saved && !warnedAboutStorage) {
      warnedAboutStorage = true;
      notify(result.message || '当前浏览器无法保存阅读记录，离开前可直接导出本次记录。', exportReadingData, '导出记录');
    }
  }

  function scheduleSave() {
    if (!current || !readingEngaged || restorePending || body.classList.contains('nav-open') || document.visibilityState !== 'visible' || performance.now() < suppressScrollUntil) return;
    progressDirty = true;
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => savePosition(), 1200);
  }

  function engage(event) {
    if (!current || body.classList.contains('nav-open') || event.target?.closest?.('input, textarea, select, button, .book-nav, .reader-topbar, #reader-settings-panel, #reader-return-hint, #reader-end-actions, [contenteditable="true"]')) return;
    interactionVersion += 1;
    readingEngaged = true;
  }

  function showReturnHint() {
    const navigation = performance.getEntriesByType?.('navigation')[0];
    if (!current || !savedAtOpen || location.hash || navigation?.type === 'back_forward' || !returnHint) return;
    if (savedAtOpen.percent <= 0 && savedAtOpen.sectionId === 'chapter-start') return;
    document.getElementById('reader-return-text').textContent = '上次读到：' + sectionName(current, savedAtOpen.sectionId);
    returnHint.hidden = false;
  }

  function prepareResume() {
    if (!current) return;
    const url = new URL(location.href);
    const requested = url.searchParams.get('reader-resume') === '1';
    const navigation = performance.getEntriesByType?.('navigation')[0];
    let hash = '';
    try { hash = decodeURIComponent(url.hash.slice(1)); } catch (_) { hash = url.hash.slice(1); }
    const allowed = requested && savedAtOpen && (!hash || hash === savedAtOpen.sectionId) && navigation?.type !== 'back_forward';
    if (requested) {
      url.searchParams.delete('reader-resume');
      try { history.replaceState(history.state, '', url.href); } catch (_) { /* file:// history may be restricted. */ }
    }
    if (!allowed) { showReturnHint(); return; }
    restorePending = true;
    const ticket = interactionVersion;
    const finish = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      restorePending = false;
      if (interactionVersion === ticket && !body.classList.contains('nav-open')) restorePosition(savedAtOpen);
    }));
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
  }

  function addBookmark() {
    if (!current) { notify('请先打开一个章节，再收藏当前小节。'); return; }
    const position = capturePosition();
    const result = store.addBookmark(current.id, position.sectionId, sectionName(current, position.sectionId));
    renderBookmarks();
    reportMutation(result, result.duplicate ? '这个小节已在书签中。' : '已添加书签。');
  }

  function toggleBookmark() {
    if (!current) return;
    const position = capturePosition();
    const existing = store.snapshot().bookmarks.find(bookmark => bookmark.chapterId === current.id && bookmark.sectionId === position.sectionId);
    if (!existing) { addBookmark(); return; }
    const result = store.removeBookmark(existing.id);
    reportMutation(result, '已取消收藏当前小节。', () => {
      const restored = store.restoreBookmark(existing);
      renderBookmarks();
      reportMutation(restored, '已恢复书签。');
    });
  }

  function stopEditingBookmark() {
    if (!editor) return;
    editor.hidden = true;
    editingBookmarkId = '';
    if (editor.parentElement !== editorHome) editorHome.append(editor);
  }

  function focusBookmarkAction(id, action = 'rename-bookmark') {
    const item = Array.from(bookmarkList.children).find(element => element.dataset.bookmarkId === id);
    const control = item?.querySelector('[data-reader-action="' + action + '"]');
    focus(control || bookmarkSearch);
    if (control) revealOnPage(control);
  }

  function revealOnPage(element) {
    const rect = element.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 12;
    if (rect.top < padding || rect.bottom > innerHeight - 24) element.scrollIntoView({ block: 'nearest', behavior: reducedMotion.matches ? 'instant' : 'auto' });
  }

  function cancelImport() {
    pendingImport = null;
    importVersion += 1;
    const preview = document.getElementById('reader-import-preview');
    if (preview) preview.hidden = true;
    if (importFile) importFile.value = '';
  }

  function cancelClear() {
    pendingClear = '';
    const confirmation = document.getElementById('reader-data-confirm');
    if (confirmation) confirmation.hidden = true;
  }

  function exportReadingData() {
    savePosition();
    const backup = store.exportData();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = make('a');
    link.href = url;
    link.download = config.bookId + '-reading-' + new Date().toISOString().slice(0, 10) + '.json';
    body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    renderStorageStatus();
    notify('已生成备份文件，请保存浏览器下载的 JSON。');
  }

  document.addEventListener('click', event => {
    const filter = event.target.closest('[data-catalogue-filter]');
    if (filter && ['all', 'unread', 'read'].includes(filter.dataset.catalogueFilter)) {
      catalogueFilter = filter.dataset.catalogueFilter;
      renderCatalogueFilter();
      if (filter.closest('#reader-catalogue-empty')) focus(document.querySelector('.reader-catalogue-filters [data-catalogue-filter="all"]'));
      return;
    }
    const openButton = event.target.closest('[data-reader-open]');
    if (openButton?.dataset.readerOpen === 'settings') { setSettingsOpen(settingsPanel.hidden, openButton); return; }
    const tab = event.target.closest('[data-reader-settings-tab]');
    if (tab) { selectSettingsCategory(tab.dataset.readerSettingsTab); return; }
    if (event.target.closest('[data-reader-settings-close]')) { setSettingsOpen(false); return; }
    if (event.target.closest('[data-reader-page]') && current) {
      // Capture before navigation, including a scroll whose debounce has not run.
      savePosition(true, true);
      return;
    }
    if (event.target.closest('#reader-bookmark-search-clear')) {
      bookmarkSearch.value = '';
      renderBookmarks();
      focus(bookmarkSearch);
      return;
    }
    const preference = event.target.closest('[data-reader-preference]');
    if (preference) {
      const result = store.setPreferences({ [preference.dataset.readerPreference]: preference.dataset.value });
      applyPreferencesPreservingPosition();
      renderStorageStatus();
      if (!result.saved) notify('排印已在本页调整，但当前无法保存设置。', exportReadingData, '导出记录');
      return;
    }
    const button = event.target.closest('[data-reader-action]');
    if (!button) return;
    const action = button.dataset.readerAction;
    try {
      if (action === 'reset-settings') {
        const result = store.resetPreferences();
        applyPreferencesPreservingPosition();
        reportMutation(result, '已恢复默认排印。');
      } else if (action === 'resume-here') {
        // The prompt names the position at entry, even if this visit has scrolled.
        const position = savedAtOpen;
        interactionVersion += 1;
        readingEngaged = false;
        restorePosition(position, true);
        savePosition(true);
      } else if (action === 'dismiss-resume') {
        returnHint.hidden = true;
      } else if (action === 'add-bookmark') {
        addBookmark();
      } else if (action === 'toggle-bookmark') {
        toggleBookmark();
      } else if (action === 'toggle-read' && current) {
        const completed = Boolean(store.snapshot().readState[current.id]?.completed);
        const result = store.setRead(current.id, !completed);
        reportMutation(result, completed ? '已取消已读标记。' : '已标记为读完。');
      } else if (action === 'rename-bookmark') {
        const bookmark = store.snapshot().bookmarks.find(item => item.id === button.dataset.bookmarkId);
        if (!bookmark) return;
        editingBookmarkId = bookmark.id;
        nameInput.value = bookmark.title;
        button.closest('.reader-bookmark-item').append(editor);
        editor.hidden = false;
        focus(nameInput);
        nameInput.select();
        revealOnPage(editor);
      } else if (action === 'cancel-rename') {
        const id = editingBookmarkId;
        stopEditingBookmark();
        focusBookmarkAction(id);
      } else if (action === 'remove-bookmark') {
        const bookmark = store.snapshot().bookmarks.find(item => item.id === button.dataset.bookmarkId);
        if (!bookmark) return;
        const result = store.removeBookmark(bookmark.id);
        const items = Array.from(bookmarkList.children);
        const index = items.findIndex(item => item.dataset.bookmarkId === bookmark.id);
        const nextId = (items[index + 1] || items[index - 1])?.dataset.bookmarkId;
        renderBookmarks();
        if (nextId) focusBookmarkAction(nextId, 'remove-bookmark');
        else focus(bookmarkSearch);
        reportMutation(result, '已删除书签。', () => {
          const restored = store.restoreBookmark(bookmark);
          renderBookmarks();
          focusBookmarkAction(bookmark.id);
          reportMutation(restored, '已恢复书签。');
        });
      } else if (action === 'reset-bookmark-filter') {
        bookmarkSearch.value = '';
        bookmarkChapter.value = 'all';
        renderBookmarks();
        focus(bookmarkSearch);
      } else if (action === 'export') {
        exportReadingData();
      } else if (action === 'cancel-import') {
        cancelImport();
        focus(importFile);
      } else if (action === 'confirm-import' && pendingImport) {
        const result = store.mergeImport(pendingImport);
        window.clearTimeout(initialVisitTimer);
        cancelImport();
        applyPreferencesPreservingPosition();
        reportMutation(result, `已合并备份：${result.bookmarks} 条书签、${result.annotations} 条划线笔记、${result.reviews} 条复习、${result.practices} 个练习目标与 ${result.practiceLogs} 次练习记录、${result.progress} 篇阅读位置。较新的修改和删除记录已保留。`);
        focus(importFile);
      } else if (['clear-progress', 'clear-bookmarks', 'clear-annotations', 'clear-reviews', 'clear-practices'].includes(action)) {
        cancelImport();
        pendingClear = action;
        document.getElementById('reader-data-confirm-text').textContent = {
          'clear-progress': '清除本书所有章节的阅读位置和已读状态？书签、划线笔记与排印设置会保留。建议先导出备份。',
          'clear-bookmarks': '清空这本书的全部书签？阅读进度、划线笔记与排印设置会保留。建议先导出备份。',
          'clear-annotations': '清空这本书的全部划线与笔记？已加入复习的内容快照保留。建议先导出备份。',
          'clear-reviews': '清空本书全部复习项目与复习安排？来源书签、笔记和练习记录保留。建议先导出备份。',
          'clear-practices': '清空本书全部练习目标和每次练习记录？建议先导出备份。'
        }[action];
        document.getElementById('reader-data-confirm').hidden = false;
        const cancel = document.querySelector('[data-reader-action="cancel-clear"]');
        focus(cancel);
        revealOnPage(document.getElementById('reader-data-confirm'));
      } else if (action === 'cancel-clear') {
        const previous = pendingClear;
        cancelClear();
        focus(document.querySelector('[data-reader-action="' + previous + '"]'));
      } else if (action === 'confirm-clear' && pendingClear) {
        const isProgress = pendingClear === 'clear-progress';
        const isAnnotations = pendingClear === 'clear-annotations';
        const clearing = pendingClear;
        const result = ({'clear-progress': () => store.clearProgress(), 'clear-bookmarks': () => store.clearBookmarks(), 'clear-annotations': () => store.clearAnnotations(), 'clear-reviews': () => store.clearReviews(), 'clear-practices': () => store.clearPractices()})[clearing]();
        if (isProgress) {
          readingEngaged = false;
          progressDirty = false;
          lastProgressSignature = '';
          window.clearTimeout(saveTimer);
          window.clearTimeout(initialVisitTimer);
          if (returnHint) returnHint.hidden = true;
        }
        cancelClear();
        reportMutation(result, ({'clear-progress':'已清除阅读进度。', 'clear-bookmarks':'已清除全部书签。', 'clear-annotations':'已清除全部划线与笔记。', 'clear-reviews':'已清空复习清单。', 'clear-practices':'已清空练习目标与记录。'})[clearing]);
        focus(importFile);
      }
    } catch (error) {
      notify(error.message || '未能完成操作，请重试。');
    }
  });

  editor?.addEventListener('submit', event => {
    event.preventDefault();
    if (!editingBookmarkId) return;
    try {
      const id = editingBookmarkId;
      const result = store.renameBookmark(editingBookmarkId, nameInput.value.trim());
      renderBookmarks();
      focusBookmarkAction(id);
      reportMutation(result, '已保存书签名称。');
    } catch (error) { notify(error.message); }
  });
  if (bookmarkChapter) {
    catalogue.forEach(chapter => {
      const option = make('option', '', chapter.label + ' · ' + chapter.title);
      option.value = chapter.id;
      bookmarkChapter.append(option);
    });
    bookmarkChapter.addEventListener('change', renderBookmarks);
    bookmarkSearch.addEventListener('input', renderBookmarks);
    bookmarkSort.addEventListener('change', renderBookmarks);
  }
  importFile?.addEventListener('change', async () => {
    const file = importFile.files && importFile.files[0];
    pendingImport = null;
    cancelClear();
    document.getElementById('reader-import-preview').hidden = true;
    const ticket = ++importVersion;
    if (!file) return;
    try {
      if (file.size > 8 * 1024 * 1024) throw new Error('备份文件超过 8 MB，请选择本网站导出的 JSON 文件。');
      const preview = store.previewImport(await file.text());
      if (ticket !== importVersion) return;
      pendingImport = preview.data;
      const summary = preview.summary;
      document.getElementById('reader-import-summary').textContent = `此备份包含 ${summary.bookmarks} 条书签、${summary.annotations} 条划线笔记、${summary.reviews} 条复习、${summary.practices} 个练习目标与 ${summary.practiceLogs} 次练习记录、${summary.progress} 篇阅读位置、${summary.completed} 篇已读标记。确认后合并，重复位置去重；本机较新的修改或删除记录将保留。`;
      document.getElementById('reader-import-preview').hidden = false;
      const confirmation = document.querySelector('[data-reader-action="confirm-import"]');
      focus(confirmation);
      revealOnPage(document.getElementById('reader-import-preview'));
    } catch (error) { if (ticket === importVersion) notify(error.message || '无法读取这个备份文件。'); }
  });

  document.addEventListener('keydown', event => {
    if (event.isComposing || event.defaultPrevented || settingsPanel.hidden || body.classList.contains('nav-open')) return;
    if (event.key === 'Escape') { event.preventDefault(); setSettingsOpen(false); return; }
    const tab = event.target.closest('[data-reader-settings-tab]');
    if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const index = settingsTabs.indexOf(tab);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? settingsTabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + settingsTabs.length) % settingsTabs.length;
      selectSettingsCategory(settingsTabs[next].dataset.readerSettingsTab);
      focus(settingsTabs[next]);
    }
  });

  window.addEventListener('wheel', engage, { passive: true });
  window.addEventListener('touchmove', engage, { passive: true });
  document.addEventListener('pointerdown', event => {
    if (event.target === document.documentElement || article?.contains(event.target)) engage(event);
  }, { passive: true });
  document.addEventListener('keydown', event => {
    if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.altKey && ['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', ' '].includes(event.key)) engage(event);
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!current || !link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin === location.origin && destination.pathname === location.pathname && destination.hash) {
      interactionVersion += 1;
      readingEngaged = true;
      if (returnHint) returnHint.hidden = true;
      window.setTimeout(scheduleSave, reducedMotion.matches ? 80 : 450);
    }
  });
  window.addEventListener('scroll', scheduleSave, { passive: true });
  window.addEventListener('reader:before-navigation', () => {
    interactionVersion += 1;
    restorePending = false;
    if (!settingsPanel.hidden && window.matchMedia('(max-width: 900px)').matches) setSettingsOpen(false, null, false);
    if (readingEngaged) progressDirty = true;
    savePosition();
  });
  window.addEventListener('reader:section-changed', updateQuickBookmark);
  const handleSystemTheme = () => { if (store.snapshot().preferences.theme === 'system') applyPreferences(); };
  if (systemTheme.addEventListener) systemTheme.addEventListener('change', handleSystemTheme);
  else systemTheme.addListener(handleSystemTheme);
  window.addEventListener('pagehide', () => { window.clearTimeout(initialVisitTimer); savePosition(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') savePosition(); });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    window.clearTimeout(initialVisitTimer);
    restorePending = false;
    progressDirty = false;
    readingEngaged = false;
    const beforePreferences = JSON.stringify(store.snapshot().preferences);
    store.refresh();
    window.dispatchEvent(new CustomEvent('reader:state-changed', {detail: {bookId: config.bookId}}));
    if (beforePreferences !== JSON.stringify(store.snapshot().preferences)) applyPreferencesPreservingPosition();
    renderPersonalState();
    renderBookmarks();
    renderStorageStatus();
    setupPersonalNavigation();
  });
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== storageKey) return;
    const beforePreferences = JSON.stringify(store.snapshot().preferences);
    const beforeBookmarks = JSON.stringify(store.snapshot().bookmarks);
    store.refresh();
    window.dispatchEvent(new CustomEvent('reader:state-changed', {detail: {bookId: config.bookId}}));
    if (beforePreferences !== JSON.stringify(store.snapshot().preferences)) applyPreferencesPreservingPosition();
    renderPersonalState();
    renderStorageStatus();
    setupPersonalNavigation();
    if (bookmarkList && !editingBookmarkId && beforeBookmarks !== JSON.stringify(store.snapshot().bookmarks)) {
      const focused = document.activeElement;
      const previousId = focused?.closest('[data-bookmark-id]')?.dataset.bookmarkId;
      const previousAction = focused?.dataset.readerAction;
      renderBookmarks();
      if (previousId) {
        const item = Array.from(bookmarkList.children).find(node => node.dataset.bookmarkId === previousId);
        const destination = item && (previousAction ? Array.from(item.querySelectorAll('button')).find(button => button.dataset.readerAction === previousAction) : item.querySelector('a'));
        focus(destination || bookmarkSearch);
      }
    }
  });

  window.addEventListener('resize', () => {
    cancelAnimationFrame(settingsResizeFrame);
    settingsResizeFrame = requestAnimationFrame(updateReadingInsets);
  }, { passive: true });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(updateReadingInsets);
    observer.observe(settingsPanel);
    if (topbar) observer.observe(topbar);
  }

  window.ReaderApp = Object.freeze({
    bookId: config.bookId, bookTitle: config.title, catalogue, current, store,
    notify, capturePosition, savePosition, exportReadingData, sectionName, make, focus
  });
  window.dispatchEvent(new Event('reader:ready'));

  body.classList.add('reader-local-ready');
  applyPreferences();
  updateReadingInsets();
  renderPersonalState();
  renderBookmarks();
  renderStorageStatus();
  setupPersonalNavigation();
  prepareResume();
  // A new chapter can be recorded after a short visible visit. Existing positions
  // are never overwritten merely by opening, resizing or returning via history.
  if (current && !savedAtOpen) initialVisitTimer = window.setTimeout(() => {
    store.refresh();
    if (store.snapshot().progress[current.id] || document.visibilityState !== 'visible' || restorePending || body.classList.contains('nav-open')) return;
    savePosition(true);
  }, 5000);
})();
