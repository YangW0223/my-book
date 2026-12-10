/* Built with an immutable allowlist. Downloads commit only after every file verifies. */
'use strict';
const MANIFEST = {"books":[{"bytes":10170166,"directory":"conversationally-speaking","files":[{"bytes":408256,"path":"conversationally-speaking/bookmarks.html","sha256":"4d57bfe08be7fcda20d237d0cc9aab2ebd436692c03fc7a0eaf00174c50a27bd"},{"bytes":443341,"path":"conversationally-speaking/index.html","sha256":"bb6db2fe71925f7e0ed689288e0bc197210bc2fe96eee9003699ae90d0736bb2"},{"bytes":406019,"path":"conversationally-speaking/notes.html","sha256":"76f7697a7cf44242269191c6332dbabd9919b93fc1de3e08e727eacbc5b59269"},{"bytes":406049,"path":"conversationally-speaking/practice.html","sha256":"501c4759b59bdbcc483e6492fcb8dfe65b42ca36ba921460ec5de3f9c77dffdb"},{"bytes":408979,"path":"conversationally-speaking/reading-data.html","sha256":"3d306357e6d471829f2f7216978467fb6c9da5cdaf044315b6d908c1945b8bd7"},{"bytes":406058,"path":"conversationally-speaking/review.html","sha256":"523babea53eb94fcbbfa702598edf31c4feda2a01646071ee768dd3cfc68e0ae"},{"bytes":716424,"path":"conversationally-speaking/search.html","sha256":"c897edd3a9eaf4e889b062ecee15bf90d573e1a10d4170bd6faeee9e88e89194"},{"bytes":437638,"path":"conversationally-speaking/谈话的力量-作者序言-中文全译.html","sha256":"27905bd463dda735ec9d393fef13d28b59db735e37fae0e29b578c51c95139ef"},{"bytes":451893,"path":"conversationally-speaking/谈话的力量-第一章-中文全译.html","sha256":"05ecc6688c9701196ecc00453614b02046c4850590a37453aff3a45866534417"},{"bytes":445055,"path":"conversationally-speaking/谈话的力量-第七章-中文全译.html","sha256":"3e1f5e01f158a1a352eddfcc4aee7f5fa59dc57ae302c5af2b79d01b8c669fdd"},{"bytes":715312,"path":"conversationally-speaking/谈话的力量-第三章-中文全译.html","sha256":"82b3239045f7273ac0d66c9f956f379787ebb2a239f8bbe5ef05cb4b7315d12e"},{"bytes":449560,"path":"conversationally-speaking/谈话的力量-第九章-中文全译.html","sha256":"08efb81155b80b309133c1f981a81d4d78ee39f7c947f0c8cb2be2ac7b9a882d"},{"bytes":505706,"path":"conversationally-speaking/谈话的力量-第二章-中文全译.html","sha256":"b8e660bea006057f4eff25d6aa4a177894663d6f3d0838efa5b812c1459fdb0a"},{"bytes":457339,"path":"conversationally-speaking/谈话的力量-第五章-中文全译.html","sha256":"653ba11ffc1a43c6f9821b20df319106979dc7a2d7fea45f52ffa8b56bdbc08b"},{"bytes":476463,"path":"conversationally-speaking/谈话的力量-第八章-中文全译.html","sha256":"0cc792d5e2592d685241804e0f2b725130616f8abc7504950a610195406d9358"},{"bytes":446028,"path":"conversationally-speaking/谈话的力量-第六章-中文全译.html","sha256":"a6fb0e5ad983ba146cfd2360ad9a6207a62490382f289019a8f53d0b72d7e313"},{"bytes":457439,"path":"conversationally-speaking/谈话的力量-第十一章-中文全译.html","sha256":"dbb9bace9eceb4afd6a15699af7e7aef10bdfd3392b940581f952cf3a0bbb85d"},{"bytes":435292,"path":"conversationally-speaking/谈话的力量-第十三章-中文全译.html","sha256":"68079366a0ee24ecab198c9c07dd3861cd907a637bbf1b2b60a536035985914f"},{"bytes":800656,"path":"conversationally-speaking/谈话的力量-第十二章-中文全译.html","sha256":"e6c5e82fb1944978b36f329e44c0784c431897ad9d4d99b51b3248545531f5be"},{"bytes":454393,"path":"conversationally-speaking/谈话的力量-第十章-中文全译.html","sha256":"f20d4dac055f141bc7e6575b13747594f3a190ea73c53f115c2690ccdf2c56fc"},{"bytes":442266,"path":"conversationally-speaking/谈话的力量-第四章-中文全译.html","sha256":"9eb81a0dffdc0dd9fafd57c19763284fbb0e8bc50f2d3d4048cba2a0591d25bc"}],"id":"conversationally-speaking","title":"谈话的力量","version":"1d90e70aed28fe2cadb7"},{"bytes":7481286,"directory":"atomic-habits","files":[{"bytes":365381,"path":"atomic-habits/bookmarks.html","sha256":"83e39647aa885c3c5ceaef3f7c9e676a8626e112c21de62e1d1de2b90309e26b"},{"bytes":1098977,"path":"atomic-habits/chapter-1.html","sha256":"fc11388db77753e011c213285dfd0da795a9ccdd7c072294ec21ff57f7ff06c5"},{"bytes":1673421,"path":"atomic-habits/chapter-2.html","sha256":"48e35836a11b8ec4ad9d4d8f3875e037b1cbc51c1cb73a5c86d15cf581bf1f27"},{"bytes":1081361,"path":"atomic-habits/chapter-3.html","sha256":"0cdd50918f0a9b0f78b04f8e8f3d760e72d1664ed940397fc43c097ff96e5ef2"},{"bytes":532068,"path":"atomic-habits/chapter-4.html","sha256":"6c6540d6287b20606fcf6ef4d4670f9a9c5de7369d46e77a4cc14e8c6b3020bb"},{"bytes":372459,"path":"atomic-habits/index.html","sha256":"2f56fb51828ea5a8ddf54c778b3649f913ba760b44aaeb9e14df86b195672354"},{"bytes":390603,"path":"atomic-habits/introduction.html","sha256":"5adb0f537a8601eede34e2ab6d24f5c6be6bed7d0d4100452ec2d31fc0072a55"},{"bytes":363144,"path":"atomic-habits/notes.html","sha256":"b630404c382c2943f5611711a0c3b77dfe871639a2915709ce3b6bf9d9cd5109"},{"bytes":363174,"path":"atomic-habits/practice.html","sha256":"e4f348afc7224d47d050c4eae5602662df15014112a2bc44de83a072bccd01c3"},{"bytes":366104,"path":"atomic-habits/reading-data.html","sha256":"ddb1f4bf11888c0a4b62488b490b0b56d8d0794fb8b6229d12ed67c1152f2081"},{"bytes":363183,"path":"atomic-habits/review.html","sha256":"7ff1dca0a1f910841236bae6a9d37d42ab5b31a38cbc895d18170622237b84d1"},{"bytes":511411,"path":"atomic-habits/search.html","sha256":"fbe83fb7bea793c88bb347ce2ffd920305d3492b51b6158ac11a210ed4cde5cb"}],"id":"atomic-habits","title":"原子习惯","version":"44084bf57e11ddcb7d85"}],"schema":1,"shell":[{"bytes":100576,"path":"index.html","sha256":"f4bfafa9e165a9ab443a5205caf1d7cfbbd6b326229f398022e8b1fbfaee22e5"},{"bytes":22839,"path":"offline.html","sha256":"c80e21547a43dcc9017ee53f807ed07e9bb9106c483c43e95875a87a18ccf8c7"}],"version":"407da1489c22bc9aa5ac"};
const ROOT = new URL(self.registration.scope);
const PREFIX = 'reader-offline-v1:' + encodeURIComponent(ROOT.pathname) + ':';
const SHELL_CACHE = PREFIX + 'shell:' + MANIFEST.version;
const DATABASE = PREFIX + 'records';
const CHANNEL = 'reader-offline-v1';
const books = new Map(MANIFEST.books.map(book => [book.id, book]));
const jobs = new Map();
const LEASE_MS = 180000;
const urlFor = path => new URL(path, ROOT).href;
const shellPaths = new Set(MANIFEST.shell.map(file => file.path));
let databasePromise;

function database() {
  if (!databasePromise) databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('books', { keyPath: 'id' });
    request.onsuccess = () => {
      request.result.onversionchange = () => { request.result.close(); databasePromise = null; };
      resolve(request.result);
    };
    request.onerror = () => { databasePromise = null; reject(request.error || new Error('无法打开离线记录')); };
    request.onblocked = () => reject(new Error('离线记录正在被旧页面占用，请关闭其他书架页面后重试。'));
  });
  return databasePromise;
}
async function readRecord(id) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readonly');
    const request = transaction.objectStore('books').get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}
async function operationLease(id, owner, action, kind = 'download') {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const store = transaction.objectStore('books');
    let message = '', changed = false;
    const key = '__lock__:' + id;
    const runtime = store.get('__runtime__');
    runtime.onsuccess = () => {
      if (['acquire', 'renew'].includes(action) && runtime.result?.version !== MANIFEST.version) {
        message = '离线功能已经更新，请刷新管理页后重试。'; transaction.abort(); return;
      }
      const request = store.get(key);
      request.onsuccess = () => {
        const existing = request.result;
        const active = existing && existing.expiresAt > Date.now();
        if (action === 'acquire') {
          if (active) { message = '这本书正在其他页面保存或移除，请等待完成后再试。'; transaction.abort(); return; }
          store.put({ id: key, owner, kind, version: MANIFEST.version, expiresAt: Date.now() + LEASE_MS, cancelled: false }); changed = true;
        } else if (action === 'renew') {
          if (!active || existing.owner !== owner) { message = '当前离线操作已过期，请重新保存。'; transaction.abort(); return; }
          if (existing.cancelled) { message = '已取消保存，原有离线副本仍保留。'; transaction.abort(); return; }
          store.put({ ...existing, expiresAt: Date.now() + LEASE_MS }); changed = true;
        } else if (action === 'release' && existing?.owner === owner) {
          store.delete(key); changed = true;
        } else if (action === 'cancel' && active && existing.kind === 'download') {
          store.put({ ...existing, cancelled: true }); changed = true;
        }
      };
    };
    transaction.oncomplete = () => resolve(changed);
    transaction.onabort = transaction.onerror = () => reject(new Error(message || '无法确认离线操作状态，请检查浏览器存储后重试。'));
  });
}
async function writeRecord(record, checkRuntime = false, owner = '') {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const store = transaction.objectStore('books');
    let message = '';
    if (checkRuntime) {
      const request = store.get('__runtime__');
      request.onsuccess = () => {
        if (request.result?.version !== MANIFEST.version) {
          message = '离线功能已经更新，请刷新管理页后重新保存。';
          transaction.abort();
        } else if (owner) {
          const lock = store.get('__lock__:' + record.id);
          lock.onsuccess = () => {
            if (lock.result?.owner !== owner || lock.result.expiresAt <= Date.now() || lock.result.cancelled) {
              message = lock.result?.cancelled ? '已取消保存，原有离线副本仍保留。' : '当前离线操作已过期，请重新保存。'; transaction.abort();
            } else store.put(record);
          };
        } else store.put(record);
      };
    } else store.put(record);
    transaction.oncomplete = () => resolve();
    transaction.onabort = transaction.onerror = () => reject(new Error(message || '未能保存离线记录，请检查浏览器存储空间后重试。'));
  });
}
async function deleteRecord(id, owner) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('books', 'readwrite');
    const store = transaction.objectStore('books');
    const runtime = store.get('__runtime__');
    let message = '';
    runtime.onsuccess = () => {
      const lock = store.get('__lock__:' + id);
      lock.onsuccess = () => {
        if (runtime.result?.version !== MANIFEST.version || lock.result?.owner !== owner || lock.result.expiresAt <= Date.now()) {
          message = '离线操作状态已变化，请刷新后重试移除。'; transaction.abort();
        } else store.delete(id);
      };
    };
    transaction.oncomplete = () => resolve();
    transaction.onabort = transaction.onerror = () => reject(new Error(message || '未能移除离线记录。'));
  });
}
function safePath(path, directory) {
  return typeof path === 'string' && !/[?#\\]/.test(path) && !path.startsWith('/')
    && !path.split('/').some(part => part === '..' || part === '.')
    && path.startsWith(directory + '/') && path.endsWith('.html');
}
function validRecord(record, book) {
  return record && record.id === book.id && typeof record.cacheName === 'string'
    && record.cacheName.startsWith(PREFIX + 'book:' + book.id + ':')
    && Array.isArray(record.files) && record.files.length > 0
    && record.files.every(file => safePath(file.path, book.directory) && /^[a-f0-9]{64}$/.test(file.sha256));
}
function relativePath(input) {
  const url = new URL(input);
  if (url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return null;
  let path;
  try { path = decodeURIComponent(url.pathname.slice(ROOT.pathname.length)); } catch (_) { return null; }
  if (path.includes('\\') || path.split('/').some(part => part === '..')) return null;
  if (MANIFEST.books.some(book => path === book.directory)) path += '/';
  if (!path || path.endsWith('/')) path += 'index.html';
  return path;
}
async function sha256(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
}
async function verifiedResponse(file, signal) {
  const url = urlFor(file.path);
  const controller = new AbortController();
  let timedOut = false;
  const abort = () => controller.abort();
  signal?.addEventListener('abort', abort, { once: true });
  if (signal?.aborted) controller.abort();
  const timeout = setTimeout(() => { timedOut = true; controller.abort(); }, 30000);
  let response, buffer;
  try {
    response = await fetch(url, { cache: 'no-store', credentials: 'same-origin', redirect: 'error', signal: controller.signal });
    buffer = await response.arrayBuffer();
  } catch (error) { if (timedOut) throw new Error('下载超时，请检查网络后重试。'); throw error; }
  finally { clearTimeout(timeout); signal?.removeEventListener('abort', abort); }
  if (!response.ok || response.status !== 200 || response.redirected
      || !response.headers.get('content-type')?.toLowerCase().includes('text/html')) {
    throw new Error('页面未能正常下载，请联网后重试。');
  }
  if (buffer.byteLength !== file.bytes || await sha256(buffer) !== file.sha256) {
    throw new Error('网站内容已更新，请先检查更新，再重新保存离线副本。');
  }
  const headers = new Headers(response.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  headers.set('x-reader-content-sha256', file.sha256);
  return new Response(buffer, { status: 200, headers });
}
async function installShell() {
  const cache = await caches.open(SHELL_CACHE);
  try {
    for (const file of MANIFEST.shell) await cache.put(urlFor(file.path), await verifiedResponse(file));
  } catch (error) {
    await caches.delete(SHELL_CACHE);
    throw error;
  }
}
self.addEventListener('install', event => {
  // A failed update leaves the existing active worker and its complete book copies.
  event.waitUntil(installShell());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await writeRecord({ id: '__runtime__', version: MANIFEST.version });
    await self.clients.claim();
    const keys = await caches.keys();
    await Promise.all(keys.filter(name => name.startsWith(PREFIX + 'shell:') && name !== SHELL_CACHE).map(name => caches.delete(name)));
  })());
});
async function bookStatus(book) {
  const record = await readRecord(book.id);
  const operation = await readRecord('__lock__:' + book.id);
  const valid = validRecord(record, book);
  let available = 0;
  if (valid && (await caches.keys()).includes(record.cacheName)) {
    const cache = await caches.open(record.cacheName);
    for (const file of record.files) {
      const response = await cache.match(urlFor(file.path));
      if (response?.ok && response.headers.get('x-reader-content-sha256') === file.sha256) available += 1;
    }
  }
  return {
    id: book.id, version: book.version, total: book.files.length, bytes: book.bytes,
    savedVersion: valid ? record.version : null, savedAt: valid ? record.savedAt : 0,
    savedTotal: valid ? record.files.length : 0, available,
    complete: Boolean(valid && available === record.files.length),
    current: Boolean(valid && record.version === book.version && available === record.files.length),
    downloading: Boolean(operation && operation.expiresAt > Date.now() && operation.kind === 'download'),
    removing: Boolean(operation && operation.expiresAt > Date.now() && operation.kind === 'remove')
  };
}
async function downloadBook(book, port) {
  if (jobs.has(book.id)) throw new Error('这本书正在保存，请等待完成，或先取消当前下载。');
  const controller = new AbortController();
  const owner = Date.now() + '-' + Math.random().toString(36).slice(2);
  const name = PREFIX + 'book:' + book.id + ':' + book.version + ':' + owner;
  const job = { controller, name, cancelled: false, kind: 'download' };
  jobs.set(book.id, job);
  let previous;
  let committed = false;
  let locked = false;
  try {
    await operationLease(book.id, owner, 'acquire'); locked = true;
    previous = await readRecord(book.id);
    const cache = await caches.open(name);
    for (let index = 0; index < book.files.length; index += 1) {
      if (job.cancelled) throw new Error('已取消保存，原有离线副本仍保留。');
      const file = book.files[index];
      await operationLease(book.id, owner, 'renew');
      await cache.put(urlFor(file.path), await verifiedResponse(file, controller.signal));
      port.postMessage({ type: 'progress', bookId: book.id, done: index + 1, total: book.files.length });
    }
    if (job.cancelled) throw new Error('已取消保存，原有离线副本仍保留。');
    await writeRecord({ id: book.id, version: book.version, cacheName: name, files: book.files,
      savedAt: Date.now(), bytes: book.bytes }, true, owner);
    committed = true;
    if (validRecord(previous, book) && previous.cacheName !== name) await caches.delete(previous.cacheName).catch(() => {});
    return bookStatus(book);
  } catch (error) {
    if (!committed) await caches.delete(name).catch(() => {});
    if (job.cancelled || error.name === 'AbortError') throw new Error('已取消保存，原有离线副本仍保留。');
    if (error.name === 'QuotaExceededError') throw new Error('浏览器存储空间不足。请移除不需要的离线副本后重试，原有副本未被替换。');
    throw error;
  } finally { jobs.delete(book.id); if (locked) await operationLease(book.id, owner, 'release').catch(() => {}); }
}
async function removeBook(book) {
  if (jobs.has(book.id)) throw new Error('请先取消当前下载，等下载停止后再移除。');
  const owner = Date.now() + '-' + Math.random().toString(36).slice(2);
  jobs.set(book.id, { kind: 'remove' });
  let locked = false;
  try {
    await operationLease(book.id, owner, 'acquire', 'remove'); locked = true;
    const keys = await caches.keys();
    await deleteRecord(book.id, owner);
    await Promise.all(keys.filter(name => name.startsWith(PREFIX + 'book:' + book.id + ':')).map(name => caches.delete(name)));
    return await bookStatus(book);
  } finally { jobs.delete(book.id); if (locked) await operationLease(book.id, owner, 'release').catch(() => {}); }
}
self.addEventListener('message', event => {
  const message = event.data;
  const port = event.ports?.[0];
  if (message?.channel !== CHANNEL || !port || !event.source?.url || relativePath(event.source.url) === null) return;
  event.waitUntil((async () => {
    try {
      let result;
      const book = books.get(message.bookId);
      if (message.action === 'status') {
        result = { version: MANIFEST.version, books: await Promise.all(MANIFEST.books.map(bookStatus)) };
      } else if (message.action === 'activate') {
        await self.skipWaiting();
        result = { version: MANIFEST.version };
      } else {
        if (!book) throw new Error('这本书尚未提供离线版本。');
        if (message.action === 'download') result = await downloadBook(book, port);
        else if (message.action === 'remove') result = await removeBook(book);
        else if (message.action === 'cancel') {
          const job = jobs.get(book.id);
          const cancelled = await operationLease(book.id, '', 'cancel');
          if (job?.kind === 'download') { job.cancelled = true; job.controller.abort(); }
          result = { cancelled };
        } else throw new Error('无法识别这个离线操作。');
      }
      port.postMessage({ type: 'done', result });
    } catch (error) {
      port.postMessage({ type: 'error', message: error.message || '离线操作未完成，请联网后重试。' });
    }
  })());
});
async function cachedNavigation(path) {
  if (shellPaths.has(path)) return (await caches.open(SHELL_CACHE)).match(urlFor(path));
  const book = MANIFEST.books.find(book => safePath(path, book.directory));
  if (!book) return null;
  const record = await readRecord(book.id);
  if (!validRecord(record, book) || !record.files.some(file => file.path === path)) return null;
  const cache = await caches.open(record.cacheName);
  return cache.match(urlFor(path));
}
function unavailable() {
  const root = ROOT.href.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return new Response('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>此页尚未保存 · 我的书架</title><style>body{margin:0;background:#f4f5f5;color:#263746;font:16px/1.8 system-ui,sans-serif}main{max-width:560px;margin:12vh auto;padding:28px}h1{font-size:25px}p{color:#637381}a{display:inline-block;margin:12px 18px 0 0;color:#315e88}a:focus-visible{outline:3px solid #8aaecf}</style><main data-offline-fallback><h1>这页尚未保存到离线副本</h1><p>当前无法取得网页。联网后，在“离线阅读”中保存整本书，就能在断网时继续打开章节、搜索和阅读记录。</p><a href="' + root + 'offline.html">查看离线阅读</a><a href="' + root + 'index.html">返回书架</a></main></html>', { status: 503, headers: { 'Content-Type': 'text/html;charset=utf-8', 'Cache-Control': 'no-store' } });
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate') return;
  const path = relativePath(event.request.url);
  if (path === null || !path.endsWith('.html')) return;
  event.respondWith((async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(event.request, { signal: controller.signal });
      if (response.status < 500) return response;
    } catch (_) { /* Network failures fall back only to an explicitly saved copy. */ }
    finally { clearTimeout(timeout); }
    try { return await cachedNavigation(path) || unavailable(); }
    catch (_) { return unavailable(); }
  })());
});
