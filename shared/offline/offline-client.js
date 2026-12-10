/* Optional website cache. Ordinary HTML remains readable without this API. */
(() => {
  'use strict';
  let config;
  try { config = JSON.parse(document.getElementById('offline-config')?.textContent || 'null'); } catch (_) { return; }
  if (!config || typeof config.root !== 'string') return;
  const rootURL = new URL(config.root, location.href);
  const workerURL = new URL('service-worker.js', rootURL);
  const manageURL = new URL('offline.html', rootURL);
  const root = document.getElementById('offline-root');
  const channel = 'reader-offline-v1';
  const supported = location.protocol !== 'file:' && window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window;
  let registration;
  let catalogue = { books: [] };
  let state;
  let busy = new Set();
  let refreshPromise = null;
  let registrationError = '';
  let activatedByUser = false;
  let errorElement;
  let waitingElement;
  let checkButton;
  let cards = new Map();
  let storageStatus;
  let notifiedUpdate = false;
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  function button(label, action, className = '') {
    const element = make('button', 'offline-button ' + className, label);
    element.type = 'button';
    element.addEventListener('click', action);
    return element;
  }
  function bytes(size) {
    return size >= 1024 * 1024 ? (size / 1024 / 1024).toFixed(1) + ' MB' : Math.ceil(size / 1024) + ' KB';
  }
  function tell(message, success = false) {
    if (!errorElement) return;
    errorElement.textContent = message;
    errorElement.dataset.tone = success ? 'success' : 'notice';
    errorElement.hidden = !message;
  }
  function unavailable(message) {
    state = null;
    cards.forEach(card => {
      card.tag.textContent = '暂时无法检查';
      card.tag.dataset.state = 'unknown';
      card.status.textContent = '暂时无法确认此浏览器中的离线副本。请检查网络和存储权限后重试。';
      card.download.disabled = true;
      card.remove.disabled = true;
      card.progress.hidden = true;
    });
    tell(message);
  }
  function rpc(action, bookId, onProgress, worker) {
    return new Promise((resolve, reject) => {
      const target = worker || registration?.active;
      if (!target) { reject(new Error('离线阅读尚未准备好，请联网后重试。')); return; }
      const ports = new MessageChannel();
      let timer;
      const resetTimeout = () => {
        clearTimeout(timer);
        timer = setTimeout(() => { ports.port1.close(); reject(new Error('操作等待过久，请检查网络后重试。')); }, action === 'download' ? 120000 : 15000);
      };
      resetTimeout();
      ports.port1.onmessage = event => {
        const data = event.data;
        if (data?.type === 'progress') { resetTimeout(); onProgress?.(data); return; }
        clearTimeout(timer);
        ports.port1.close();
        if (data?.type === 'error') reject(new Error(data.message));
        else if (data?.type === 'done') resolve(data.result);
        else reject(new Error('无法读取离线操作结果，请刷新管理页重试。'));
      };
      try { target.postMessage({ channel, action, bookId }, [ports.port2]); }
      catch (error) { clearTimeout(timer); reject(error); }
    });
  }
  function showWaiting() {
    if (waitingElement) waitingElement.hidden = !registration?.waiting;
    if (registration?.waiting && !root && !notifiedUpdate) {
      notifiedUpdate = true;
      window.ReaderApp?.notify('离线阅读功能已有更新，可在管理页应用。', () => { location.href = manageURL.href; }, '查看更新');
    }
  }
  function watchRegistration(reg) {
    registration = reg;
    showWaiting();
    reg.addEventListener('updatefound', () => {
      const worker = reg.installing;
      worker?.addEventListener('statechange', () => {
        showWaiting();
        if (worker.state === 'activated' && root) refresh().catch(error => tell(error.message));
      });
    });
  }
  async function register() {
    if (!supported) return null;
    try {
      // Existing registrations work offline; a failed update must not block them.
      let reg = await navigator.serviceWorker.getRegistration(rootURL.href);
      if (!reg || reg.scope !== rootURL.href) reg = await navigator.serviceWorker.register(workerURL.href, { scope: rootURL.pathname, updateViaCache: 'none' });
      watchRegistration(reg);
      if (!reg.active) {
        await Promise.race([navigator.serviceWorker.ready, new Promise((_, reject) => setTimeout(() => reject(new Error('离线功能未能安装，请联网后刷新此页。')), 20000))]);
        reg = await navigator.serviceWorker.getRegistration(rootURL.href);
        watchRegistration(reg);
      }
      reg.update().catch(() => {});
      registrationError = '';
      return reg;
    } catch (error) {
      registrationError = error.message || '当前浏览器无法启用网站离线阅读。';
      if (root) unavailable(registrationError);
      return null;
    }
  }
  async function applyUpdate() {
    if (!registration?.waiting) return;
    if (busy.size) { tell('请等待当前下载结束，再应用更新。'); return; }
    activatedByUser = true;
    tell('正在应用更新，完成后将重新打开管理页。');
    await rpc('activate', null, null, registration.waiting).catch(error => { activatedByUser = false; tell(error.message); });
  }
  async function refresh() {
    if (!registration?.active) throw new Error(registrationError || '离线功能尚未准备好，请联网后重试。');
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      try {
        state = await rpc('status');
        renderState();
        showWaiting();
        if (navigator.storage?.estimate && storageStatus) {
          try {
            const estimate = await navigator.storage.estimate();
            storageStatus.textContent = `本站所在域名的浏览器存储约使用 ${bytes(estimate.usage || 0)}。离线副本可能被浏览器清理，出发前可再次检查。`;
          } catch (_) { storageStatus.textContent = '离线副本可能被浏览器清理，出发前可再次检查。'; }
        }
        return state;
      } catch (error) { unavailable(error.message); throw error; }
      finally { refreshPromise = null; }
    })();
    return refreshPromise;
  }
  function renderState() {
    if (!state) return;
    const mismatchedWorker = state.version !== catalogue.version;
    for (const book of catalogue.books) {
      const card = cards.get(book.id);
      const item = state.books.find(item => item.id === book.id);
      if (!card || !item) continue;
      const active = busy.has(book.id) || item.downloading || item.removing;
      card.download.disabled = active || !navigator.onLine || mismatchedWorker;
      card.remove.disabled = active || !item.savedVersion;
      card.cancel.hidden = !busy.has(book.id) && !item.downloading;
      card.confirm.hidden = true;
      card.download.textContent = item.current ? '重新检查并保存' : item.complete ? '更新离线副本' : item.savedVersion ? '重新保存本书' : '保存本书';
      card.tag.dataset.state = item.current ? 'ready' : item.complete ? 'outdated' : item.savedVersion ? 'partial' : 'none';
      card.tag.textContent = item.removing ? '正在移除' : active ? '正在保存' : item.current ? '已保存 · 最新版本' : item.complete ? '已有副本 · 可更新' : item.savedVersion ? '副本不完整' : '尚未保存';
      if (!active) {
        card.progress.hidden = true;
        card.status.textContent = item.complete
          ? `已完整保存 ${item.savedPageCount ?? item.savedTotal} 个页面及阅读资源 · ${new Date(item.savedAt).toLocaleString('zh-CN')} · 版本 ${item.savedVersion.slice(0, 8)}`
          : item.savedVersion ? `可用 ${item.available} / ${item.savedTotal} 个文件。请联网重新保存，补齐丢失的页面与资源。`
          : '保存后，断网也能打开已发布章节、正文搜索与个人阅读页面。';
      }
      if (mismatchedWorker) tell('网站已有新版本，请点击“应用更新”，再保存最新离线副本。');
    }
  }
  async function saveBook(book) {
    const card = cards.get(book.id);
    if (!card || busy.has(book.id)) return;
    busy.add(book.id);
    card.confirm.hidden = true;
    card.progress.hidden = false;
    card.progress.value = 0;
    card.progress.max = book.fileCount;
    card.status.textContent = '准备保存，原有副本将在全部页面与资源完成后替换。';
    renderState();
    tell('');
    try {
      const saved = await rpc('download', book.id, progress => {
        card.progress.value = progress.done;
        card.progress.max = progress.total;
        card.status.textContent = `已保存 ${progress.done} / ${progress.total} 个文件，请保持此页打开。`;
      });
      if (!saved?.complete || !saved?.current) throw new Error('尚未确认全部页面与资源可用，请检查副本后重新保存。');
      tell(`《${book.title}》已完整保存，可以离线阅读。`, true);
    } catch (error) { tell(error.message); }
    finally { busy.delete(book.id); await refresh().catch(error => tell(error.message)); }
  }
  async function cancelBook(bookId) {
    try {
      const result = await rpc('cancel', bookId);
      for (let attempt = 0; attempt < 30; attempt += 1) {
        const checked = await refresh();
        if (!checked?.books.find(item => item.id === bookId)?.downloading) {
          tell(result.cancelled ? '保存已取消，原有离线副本仍保留。' : '当前没有正在进行的下载。');
          return;
        }
        await new Promise(resolve => setTimeout(resolve, 150));
      }
      tell('取消指令已发送，正在等待当前页面下载停止。稍后可再次检查副本。');
    } catch (error) { tell(error.message); }
  }
  function setupViewTabs() {
    const tablist = document.getElementById('offline-view-tabs');
    if (!root || !tablist) return;
    const tabs = Array.from(tablist.querySelectorAll('[data-offline-view]'));
    const activate = (view, focus = false, updateURL = false) => {
      for (const tab of tabs) {
        const selected = tab.dataset.offlineView === view;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
        if (selected && focus) tab.focus();
      }
      if (updateURL) {
        const url = new URL(location.href);
        url.hash = 'offline-panel-' + view;
        try { history.replaceState(null, '', url.href); } catch (_) { /* Local HTML may disallow history updates. */ }
      }
    };
    const hashView = () => activate(location.hash === '#offline-panel-backups' ? 'backups' : 'books');
    for (const [index, tab] of tabs.entries()) {
      tab.addEventListener('click', () => activate(tab.dataset.offlineView, false, true));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[next].dataset.offlineView, true, true);
      });
    }
    tablist.hidden = false;
    hashView();
    window.addEventListener('hashchange', hashView);
  }
  function setupPage() {
    if (!root) return;
    try { catalogue = JSON.parse(document.getElementById('offline-catalogue').textContent); }
    catch (_) { root.textContent = '无法读取离线书籍清单，请重新打开此页。'; return; }
    const overview = make('section', 'offline-overview');
    const network = make('p', 'offline-network');
    network.id = 'offline-network';
    const networkState = () => {
      network.dataset.online = String(navigator.onLine);
      network.textContent = navigator.onLine ? '当前在线' : '当前离线 · 可阅读已保存的书籍';
      renderState();
    };
    networkState();
    window.addEventListener('online', () => { networkState(); refresh().catch(error => tell(error.message)); });
    window.addEventListener('offline', networkState);
    const actions = make('div', 'offline-global-actions');
    checkButton = button('检查更新与副本', async () => {
      checkButton.disabled = true;
      try {
        if (!registration?.active && !await register()) throw new Error(registrationError || '暂时无法启用离线功能，请联网后重试。');
        let updateSucceeded = true;
        try { await registration.update(); } catch (_) { updateSucceeded = false; }
        const checked = await refresh();
        if (!checked) throw new Error('还未取得副本检查结果，请稍后重试。');
        if (!registration?.waiting) tell(updateSucceeded
          ? '已检查当前副本。若网站刚发布，请稍后再次检查更新。'
          : '已检查本地副本；暂时无法检查网站新版本，请联网后再试。', updateSucceeded);
      } catch (error) { unavailable(error.message); }
      finally { checkButton.disabled = !supported; }
    });
    actions.append(checkButton);
    overview.append(network, actions);
    errorElement = make('p', 'offline-message');
    errorElement.id = 'offline-message';
    errorElement.setAttribute('role', 'status');
    errorElement.setAttribute('aria-live', 'polite');
    errorElement.hidden = true;
    waitingElement = make('section', 'offline-message offline-update');
    waitingElement.id = 'offline-update';
    waitingElement.hidden = true;
    waitingElement.append(make('p', '', '离线阅读功能已有新版本。应用后会刷新此页，已保存的书籍和个人记录会保留。'), button('应用更新', applyUpdate, 'offline-button-primary'));
    const list = make('ul', 'offline-books');
    const selected = new URL(location.href).searchParams.get('book') || config.bookId;
    for (const book of catalogue.books) {
      const item = make('li', 'offline-book');
      item.dataset.bookId = book.id;
      item.dataset.selected = String(selected === book.id);
      const heading = make('div', 'offline-book-header');
      const title = make('div');
      title.append(make('h2', '', book.title), make('p', 'offline-book-meta', `${book.pageCount ?? book.fileCount} 个阅读页面 · 含阅读资源约 ${bytes(book.bytes)}`));
      const tag = make('span', 'offline-tag', '正在检查');
      heading.append(title, tag);
      const status = make('p', 'offline-book-status', '正在检查浏览器中的离线副本…');
      status.setAttribute('aria-live', 'polite');
      const progress = make('progress', 'offline-progress');
      progress.hidden = true; progress.max = book.fileCount; progress.value = 0;
      progress.setAttribute('aria-label', book.title + '保存进度');
      const controls = make('div', 'offline-book-actions');
      const download = button('保存本书', () => saveBook(book), 'offline-button-primary');
      download.disabled = true;
      const cancel = button('取消保存', () => cancelBook(book.id));
      cancel.hidden = true;
      const confirm = make('section', 'offline-confirm'); confirm.hidden = true;
      const remove = button('移除副本', () => { confirm.hidden = false; confirm.querySelector('button').focus(); }, 'offline-button-danger');
      remove.disabled = true;
      confirm.append(make('p', '', '移除这本书的离线页面？书签、笔记、复习和练习记录会保留在当前浏览器中。'));
      const confirmButtons = make('div', 'offline-global-actions');
      confirmButtons.append(button('取消', () => { confirm.hidden = true; remove.focus(); }), button('确认移除', async () => {
        try { await rpc('remove', book.id); tell(`已移除《${book.title}》的离线副本，个人阅读记录已保留。`, true); await refresh(); download.focus(); }
        catch (error) { tell(error.message); }
      }, 'offline-button-danger'));
      confirm.append(confirmButtons);
      const link = make('a', 'offline-book-link', '打开书籍'); link.href = './' + book.directory + '/index.html';
      controls.append(download, cancel, remove, link);
      item.append(heading, status, progress, controls, confirm);
      list.append(item);
      cards.set(book.id, { item, tag, status, progress, download, cancel, remove, confirm });
    }
    storageStatus = make('p', 'offline-storage');
    root.replaceChildren(overview, waitingElement, errorElement, list, storageStatus);
    if (!supported) {
      checkButton.disabled = true;
      tell(location.protocol === 'file:'
        ? '你正在打开本地 HTML。请保留整个站点目录及其资源，单文件阅读请使用独立导出的 HTML。网站离线保存需要在 HTTPS 网站或 localhost 中使用。'
        : '当前浏览器或访问方式不支持网站离线保存。可以通过 HTTPS 打开网站，或使用独立导出的 HTML 阅读。');
      cards.forEach(card => { card.tag.textContent = '当前不可用'; card.status.textContent = '正文和本地记录功能仍可正常使用。'; });
    }
  }
  setupPage();
  setupViewTabs();
  if (supported) navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (activatedByUser) { location.reload(); return; }
    if (registration?.active) refresh().catch(error => tell(error.message));
  });
  const ready = register().then(async reg => { if (reg && root) await refresh().catch(error => tell(error.message)); return reg; });
  window.ReaderOffline = Object.freeze({ ready, status: () => rpc('status'), refresh, applyUpdate,
    download: (bookId, progress) => rpc('download', bookId, progress), cancel: bookId => rpc('cancel', bookId), remove: bookId => rpc('remove', bookId) });
  document.addEventListener('visibilitychange', () => { if (root && document.visibilityState === 'visible') refresh().catch(() => {}); });
})();
