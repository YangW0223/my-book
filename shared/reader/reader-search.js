/* Full-text search uses only the static index embedded in search.html. */
(() => {
  'use strict';
  const app = window.ReaderApp;
  if (!app) return;
  const { catalogue, current, make } = app;
  const chapterMap = new Map(catalogue.map(chapter => [chapter.id, chapter]));
  const pageSize = 20;
  const blockTags = new Set(['P', 'LI', 'TD', 'TH', 'FIGCAPTION', 'BLOCKQUOTE', 'PRE', 'DT', 'DD', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);
  const skipTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE']);
  const normalText = text => String(text || '').replace(/\s+/g, ' ').trim();

  // Keep a map back to the exact source characters, including full-width text.
  function folded(text) {
    const starts = [], ends = [];
    let value = '', offset = 0;
    for (const character of text) {
      const part = character.normalize('NFKC').toLowerCase();
      for (let index = 0; index < part.length; index += 1) {
        starts.push(offset);
        ends.push(offset + character.length);
      }
      value += part;
      offset += character.length;
    }
    return { value, starts, ends };
  }

  function matches(text, query) {
    const haystack = folded(text);
    const needle = folded(normalText(query)).value;
    const result = [];
    if (!needle) return result;
    let offset = 0;
    while ((offset = haystack.value.indexOf(needle, offset)) !== -1) {
      const interval = { start: haystack.starts[offset], end: haystack.ends[offset + needle.length - 1] };
      const previous = result[result.length - 1];
      // Compatibility ligatures can expand to several matches in one glyph.
      // Count and paint each original text interval once.
      if (!previous || previous.start !== interval.start || previous.end !== interval.end) result.push(interval);
      offset += needle.length;
    }
    return result;
  }

  function fingerprint(text) {
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
    return (hash >>> 0).toString(36);
  }

  function sectionTitle(chapter, id) {
    return chapter.sections.find(section => section.id === id)?.title || '本章开篇';
  }

  function appendSnippet(element, text, match, query) {
    const start = Math.max(0, match.start - 44);
    const end = Math.min(text.length, Math.max(match.end + 72, start + 150));
    const excerpt = text.slice(start, end);
    const intervals = matches(excerpt, query);
    let cursor = 0;
    if (start) element.append(document.createTextNode('…'));
    intervals.forEach(interval => {
      element.append(document.createTextNode(excerpt.slice(cursor, interval.start)));
      const mark = make('mark', '', excerpt.slice(interval.start, interval.end));
      element.append(mark);
      cursor = interval.end;
    });
    element.append(document.createTextNode(excerpt.slice(cursor)));
    if (end < text.length) element.append(document.createTextNode('…'));
  }

  function configureSearchPage() {
    const form = document.getElementById('reader-search-form');
    if (!form) return;
    const queryInput = document.getElementById('reader-fulltext-query');
    const scopeInput = document.getElementById('reader-fulltext-scope');
    const status = document.getElementById('reader-search-status');
    const list = document.getElementById('reader-search-results');
    const empty = document.getElementById('reader-search-empty');
    const more = document.getElementById('reader-search-more');
    const clear = document.getElementById('reader-fulltext-clear');
    let index = [];
    try {
      const data = JSON.parse(document.getElementById('reader-search-index')?.textContent || 'null');
      if (data?.version !== 1 || !Array.isArray(data.blocks)) throw new Error('index');
      index = data.blocks.filter(block => chapterMap.has(block.chapterId) && Number.isInteger(block.blockIndex)
        && typeof block.text === 'string' && chapterMap.get(block.chapterId).sections.some(section => section.id === block.sectionId));
    } catch (_) {
      status.textContent = '此页面的正文索引无法读取，请重新下载完整的搜索页面。';
      form.querySelector('button[type="submit"]').disabled = true;
      return;
    }
    const params = new URL(location.href).searchParams;
    queryInput.value = (params.get('q') || '').slice(0, 200);
    const requestedScope = params.get('scope') || params.get('from');
    scopeInput.value = chapterMap.has(requestedScope) ? requestedScope : 'all';
    let hits = [];
    let shown = 0;
    let activeQuery = '';
    let activeScope = 'all';
    let timer = 0;

    function reflectURL() {
      try {
        const url = new URL(location.href);
        if (activeQuery) url.searchParams.set('q', activeQuery); else url.searchParams.delete('q');
        if (activeScope !== 'all') url.searchParams.set('scope', activeScope); else url.searchParams.set('scope', 'all');
        history.replaceState(history.state, '', url);
      } catch (_) { /* Search also works in a standalone downloaded file. */ }
    }

    function showMore() {
      const limit = Math.min(hits.length, shown + pageSize);
      const fragment = document.createDocumentFragment();
      for (let itemIndex = shown; itemIndex < limit; itemIndex += 1) {
        const hit = hits[itemIndex];
        const chapter = chapterMap.get(hit.block.chapterId);
        const item = make('li', 'reader-search-result');
        const link = make('a');
        const query = new URLSearchParams({
          search: activeQuery,
          block: String(hit.block.blockIndex),
          match: String(hit.occurrence),
          check: fingerprint(hit.block.text),
          'search-scope': activeScope
        });
        link.href = chapter.href + '?' + query.toString() + '#' + encodeURIComponent(hit.block.sectionId);
        const label = chapter.label + ' · ' + chapter.title + ' / ' + sectionTitle(chapter, hit.block.sectionId);
        link.append(make('span', 'reader-search-result-meta', label));
        const snippet = make('p', 'reader-search-result-snippet');
        appendSnippet(snippet, hit.block.text, hit.match, activeQuery);
        link.append(snippet);
        item.append(link);
        fragment.append(item);
      }
      list.append(fragment);
      shown = limit;
      more.hidden = shown >= hits.length;
      more.textContent = '显示更多结果（已显示 ' + shown + ' / ' + hits.length + ' 处）';
    }

    function runSearch() {
      window.clearTimeout(timer);
      activeQuery = normalText(queryInput.value).slice(0, 200);
      activeScope = chapterMap.has(scopeInput.value) ? scopeInput.value : 'all';
      clear.hidden = !queryInput.value;
      hits = [];
      shown = 0;
      list.replaceChildren();
      more.hidden = true;
      reflectURL();
      if (!activeQuery) {
        status.textContent = '输入关键词，找到书中的原话。';
        empty.hidden = false;
        empty.querySelector('h2').textContent = '从一句话，回到上下文';
        empty.querySelector('p').textContent = '搜索结果会显示所属章节和附近文字，点击即可回到原文。';
        return;
      }
      let paragraphs = 0;
      index.forEach(block => {
        if (activeScope !== 'all' && block.chapterId !== activeScope) return;
        const found = matches(block.text, activeQuery);
        if (found.length) paragraphs += 1;
        found.forEach((match, occurrence) => hits.push({ block, match, occurrence }));
      });
      const scopeText = activeScope === 'all' ? '全书正文' : chapterMap.get(activeScope).label;
      status.textContent = scopeText + ' · 找到 ' + hits.length + ' 处匹配，分布在 ' + paragraphs + ' 个段落。';
      empty.hidden = Boolean(hits.length);
      if (!hits.length) {
        empty.querySelector('h2').textContent = '没有找到“' + activeQuery + '”';
        empty.querySelector('p').textContent = activeScope === 'all' ? '试试更短的词句。搜索匹配原文中的连续文字，不进行语义推断。' : '可以缩短关键词，或切换到“全书正文”继续查找。';
      } else showMore();
    }

    form.addEventListener('submit', event => { event.preventDefault(); runSearch(); });
    queryInput.addEventListener('input', event => {
      clear.hidden = !queryInput.value;
      if (event.isComposing) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(runSearch, 200);
    });
    queryInput.addEventListener('compositionend', () => { window.clearTimeout(timer); timer = window.setTimeout(runSearch, 200); });
    scopeInput.addEventListener('change', runSearch);
    clear.addEventListener('click', () => { queryInput.value = ''; runSearch(); queryInput.focus(); });
    more.addEventListener('click', () => {
      const next = shown;
      showMore();
      list.children[next]?.querySelector('a')?.focus({ preventScroll: true });
      list.children[next]?.scrollIntoView({ block: 'nearest', behavior: 'auto' });
    });
    runSearch();
  }

  // Same depth-first ownership walk as tools/reader_search.py. Runtime marks are
  // transparent because they are not block owners; nested dialogue/list content
  // is indexed exactly once, including direct text before and after sub-blocks.
  function collectBlocks(body, chapter) {
    const runs = [];
    const sections = new Set(chapter.sections.map(section => section.id));
    let sectionId = 'chapter-start';
    function add(textNode, owner) {
      if (!textNode.nodeValue) return;
      const previous = runs[runs.length - 1];
      if (previous && previous.owner === owner && previous.sectionId === sectionId) previous.nodes.push(textNode);
      else runs.push({ owner, sectionId, nodes: [textNode] });
    }
    function visit(element, owner) {
      if (skipTags.has(element.tagName)) return;
      if ((element.tagName === 'H2' || element.tagName === 'H3') && sections.has(element.id)) sectionId = element.id;
      if (blockTags.has(element.tagName)) owner = element;
      Array.from(element.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) add(child, owner);
        else if (child.nodeType === Node.ELEMENT_NODE) visit(child, owner);
      });
    }
    visit(body, body);
    const blocks = [];
    runs.forEach(run => {
      const raw = run.nodes.map(node => node.nodeValue).join('');
      let text = '';
      const starts = [], ends = [];
      for (let offset = 0; offset < raw.length; offset += 1) {
        if (/\s/.test(raw[offset])) {
          if (text && text[text.length - 1] !== ' ') { text += ' '; starts.push(offset); ends.push(offset + 1); }
          else if (text) ends[ends.length - 1] = offset + 1;
        } else { text += raw[offset]; starts.push(offset); ends.push(offset + 1); }
      }
      if (text.endsWith(' ')) { text = text.slice(0, -1); starts.pop(); ends.pop(); }
      if (text) blocks.push({ ...run, text, starts, ends, blockIndex: blocks.length });
    });
    return blocks;
  }

  function textRange(block, interval) {
    const startOffset = block.starts[interval.start];
    const endOffset = block.ends[interval.end - 1];
    if (!Number.isInteger(startOffset) || !Number.isInteger(endOffset)) return null;
    let cursor = 0, start = null, end = null;
    for (const node of block.nodes) {
      const next = cursor + node.nodeValue.length;
      if (!start && startOffset < next) start = { node, offset: startOffset - cursor };
      if (!end && endOffset <= next) end = { node, offset: endOffset - cursor };
      cursor = next;
      if (start && end) break;
    }
    if (!start || !end) return null;
    const range = document.createRange();
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset);
    return range;
  }

  function markFallback(ranges) {
    // Split each individual text node; never wrap links, headings or other elements.
    const pieces = [];
    ranges.forEach(range => {
      const iterator = document.createTreeWalker(range.commonAncestorContainer.nodeType === Node.TEXT_NODE
        ? range.commonAncestorContainer.parentNode : range.commonAncestorContainer, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = iterator.nextNode())) {
        if (!range.intersectsNode(node)) continue;
        const start = node === range.startContainer ? range.startOffset : 0;
        const end = node === range.endContainer ? range.endOffset : node.nodeValue.length;
        if (end > start) pieces.push({ node, start, end });
      }
    });
    // DOM order backwards keeps all earlier text-node offsets valid.
    pieces.reverse().forEach(piece => {
      if (!piece.node.isConnected) return;
      const range = document.createRange();
      range.setStart(piece.node, piece.start);
      range.setEnd(piece.node, piece.end);
      const mark = document.createElement('mark');
      mark.dataset.readerSearchHighlight = 'true';
      range.surroundContents(mark);
    });
  }

  function configureChapterMatch() {
    if (!current) return;
    const url = new URL(location.href);
    const query = normalText(url.searchParams.get('search') || '').slice(0, 200);
    if (!query) return;
    const article = document.querySelector('article.reader');
    const body = article?.querySelector('.chapter-body');
    if (!body) return;
    const blocks = collectBlocks(body, current);
    const requestedBlock = url.searchParams.has('block') ? Number(url.searchParams.get('block')) : NaN;
    const requestedMatch = Number(url.searchParams.get('match'));
    const expected = url.searchParams.get('check');
    let sectionId = '';
    try { sectionId = decodeURIComponent(url.hash.slice(1)); } catch (_) { /* Invalid hashes use nearest result. */ }
    let block = Number.isSafeInteger(requestedBlock) && requestedBlock >= 0 ? blocks[requestedBlock] : null;
    let changed = false;
    if (!block || (expected && expected !== fingerprint(block.text)) || !matches(block.text, query).length) {
      block = blocks.find(item => item.sectionId === sectionId && matches(item.text, query).length);
      changed = true;
    }
    const found = block ? matches(block.text, query) : [];
    const active = found[Number.isSafeInteger(requestedMatch) && requestedMatch >= 0 ? requestedMatch : 0] || found[0];
    let ranges = [];
    const targetRange = block && active ? textRange(block, active) : null;
    if (block && active) {
      ranges = found.map(match => textRange(block, match)).filter(Boolean);
      if (window.CSS?.highlights && typeof window.Highlight === 'function') CSS.highlights.set('reader-search', new Highlight(...ranges));
      else markFallback(ranges);
    }
    const banner = make('section', 'reader-search-context');
    banner.setAttribute('aria-label', '正文搜索定位');
    const message = block && active
      ? (changed ? '正文内容有更新，已找到本小节中的相关文字。' : '已定位“' + query + '”，本段有 ' + found.length + ' 处匹配。')
      : '这处文字可能已调整。已到达原小节，可返回搜索结果重新查找。';
    banner.append(make('p', '', message));
    const actions = make('div', 'reader-search-context-actions');
    const back = make('a', '', '返回结果');
    const scope = url.searchParams.get('search-scope');
    back.href = './search.html?' + new URLSearchParams({ q: query, scope: chapterMap.has(scope) ? scope : 'all', from: current.id }).toString();
    actions.append(back);
    const clear = make('button', 'reader-button', '清除高亮');
    clear.type = 'button';
    actions.append(clear);
    banner.append(actions);
    article.parentElement.insertBefore(banner, article);

    function clearHighlight() {
      window.CSS?.highlights?.delete('reader-search');
      body.querySelectorAll('mark[data-reader-search-highlight]').forEach(mark => mark.replaceWith(...mark.childNodes));
      body.querySelectorAll('.reader-search-target').forEach(element => element.classList.remove('reader-search-target'));
      banner.remove();
      const next = new URL(location.href);
      ['search', 'block', 'match', 'check', 'search-scope'].forEach(name => next.searchParams.delete(name));
      try { history.replaceState(history.state, '', next); } catch (_) { /* file:// history is optional */ }
    }
    clear.addEventListener('click', () => {
      const target = block?.owner || article;
      clearHighlight();
      const had = target.hasAttribute('tabindex');
      if (!had) { target.tabIndex = -1; target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true }); }
      target.focus({ preventScroll: true });
    });
    if (!block || !active) return;
    let cancelled = false;
    const cancel = () => { cancelled = true; };
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(name => window.addEventListener(name, cancel, { once: true, passive: true }));
    let placed = false;
    function positionTarget() {
      if (cancelled) return;
      const rect = targetRange?.getBoundingClientRect();
      const element = block.owner;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 20;
      const bannerHeight = getComputedStyle(banner).position === 'sticky' ? banner.getBoundingClientRect().height + 12 : 0;
      const top = (rect?.height ? rect.top : element.getBoundingClientRect().top) + window.scrollY - offset - bannerHeight - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      if (!placed) {
        placed = true;
        const had = element.hasAttribute('tabindex');
        if (!had) { element.tabIndex = -1; element.addEventListener('blur', () => element.removeAttribute('tabindex'), { once: true }); }
        element.focus({ preventScroll: true });
        element.classList.add('reader-search-target');
        window.setTimeout(() => element.classList.remove('reader-search-target'), 2200);
      }
    }
    // Browser fragment restoration and image/font layout must settle first.
    function schedulePosition() { requestAnimationFrame(() => requestAnimationFrame(positionTarget)); }
    if (document.readyState === 'complete') schedulePosition(); else window.addEventListener('load', schedulePosition, { once: true });
    document.fonts?.ready.then(() => { if (document.readyState === 'complete') schedulePosition(); });
    window.addEventListener('pageshow', event => { if (!event.persisted) schedulePosition(); });
  }

  configureSearchPage();
  configureChapterMatch();
})();
