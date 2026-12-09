(() => {
  'use strict';

  const body = document.body;
  const nav = document.getElementById('book-nav');
  if (!body || !nav) return;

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
  const storageKey = 'conversationally-speaking:nav-collapsed';
  const background = Array.from(document.querySelectorAll('main.main, .reader-topbar'))
    .filter(element => !nav.contains(element));
  const initialInert = new Map(background.map(element => [element, element.inert]));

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
    body.classList.toggle('nav-open', drawerOpen);
    body.classList.toggle('nav-collapsed', !mobile.matches && desktopCollapsed);
    nav.inert = !expanded;
    background.forEach(element => {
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
