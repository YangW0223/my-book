/* Built with an immutable allowlist. Downloads commit only after every file verifies. */
'use strict';
const MANIFEST = {"books":[{"bytes":11684885,"directory":"conversationally-speaking","files":[{"bytes":463900,"path":"conversationally-speaking/bookmarks.html","sha256":"5353b17749c9603673ffaff07986fcaa61a88422e9f3f34e0a36983b1ea904eb"},{"bytes":1073052,"path":"conversationally-speaking/index.html","sha256":"2bff12f3520f0e0344dc1a36e9995c692268c00cecbdb3d17490fbc939947a32"},{"bytes":461655,"path":"conversationally-speaking/notes.html","sha256":"01b57415c33d19dd7218de23e364f804a14618538f2cc4946af9effcc1592b2e"},{"bytes":461685,"path":"conversationally-speaking/practice.html","sha256":"879d2df76daf75c00f7fb3d91184b823bea464cbb46603c6a38d3b7960ebdd7f"},{"bytes":464626,"path":"conversationally-speaking/reading-data.html","sha256":"845c93a635435e3c1cbe72a4031f3a8f23784dc9d4c71eafa8a0a3ece67c0581"},{"bytes":461694,"path":"conversationally-speaking/review.html","sha256":"f1391c69160adacd6e6a48f2b3488e32d4903586278df616fa385cccb5d27b4a"},{"bytes":771858,"path":"conversationally-speaking/search.html","sha256":"7ba6a6fe1c464848c515302b738f2eecaa1b1a99a178ea5a179ca0e6c9631fea"},{"bytes":476929,"path":"conversationally-speaking/谈话的力量-作者序言-中文全译.html","sha256":"4274c8394ec23f567a23b2fcffc73eba7c1bf131b3689faee7e73e2e3ab8ff44"},{"bytes":491296,"path":"conversationally-speaking/谈话的力量-第一章-中文全译.html","sha256":"311e95679133cb81c264205b207ed57d261a91138d0aee7079392ef97a0a4459"},{"bytes":484449,"path":"conversationally-speaking/谈话的力量-第七章-中文全译.html","sha256":"a7ee5c0b706358b565c825384c38914e113eee28f75b59935d48f3d5f558a051"},{"bytes":754706,"path":"conversationally-speaking/谈话的力量-第三章-中文全译.html","sha256":"300e61fc9704ae944fac2e4e0c0ed4eaf14db829d12af6bbd48a8edaf53aa26b"},{"bytes":488954,"path":"conversationally-speaking/谈话的力量-第九章-中文全译.html","sha256":"61fd6e65742a83f979b3efd0a8be42342fc580611174e1f5bc2881a61ff71f63"},{"bytes":545100,"path":"conversationally-speaking/谈话的力量-第二章-中文全译.html","sha256":"6eff6cc1a7acf1f253aa700e7b2ff6d0b902174cf3ee25febcb8df880ab16552"},{"bytes":496733,"path":"conversationally-speaking/谈话的力量-第五章-中文全译.html","sha256":"0b42cf5a39c3fabf3a5a7943b0bb70624ff4d412f72d125459ec8c1a29d130e8"},{"bytes":515857,"path":"conversationally-speaking/谈话的力量-第八章-中文全译.html","sha256":"5fb513fb57bf36591905aaa114dc5f11f387db86713b59cbe7c01b9dc4fbeca4"},{"bytes":485422,"path":"conversationally-speaking/谈话的力量-第六章-中文全译.html","sha256":"6e15459c5973538741a25c9276dba1c8f2303fa572c169ef825264d8e9aab2d0"},{"bytes":496845,"path":"conversationally-speaking/谈话的力量-第十一章-中文全译.html","sha256":"243aa4b2e99c7e71a70a2da9b24e4f92185696e881dba094ed584cb8a44475eb"},{"bytes":474597,"path":"conversationally-speaking/谈话的力量-第十三章-中文全译.html","sha256":"27da22f849f3f8a7f6661184d63770f0ab55214bb373cf74709363ab8f73dc98"},{"bytes":840071,"path":"conversationally-speaking/谈话的力量-第十二章-中文全译.html","sha256":"a33af55a3748bdb07c253dfa7d89bfb9e6b2927238d841e4c3e1aa551b9dfb2b"},{"bytes":493796,"path":"conversationally-speaking/谈话的力量-第十章-中文全译.html","sha256":"91b8505dd4cca0c455f98e34978736a901082e469af0fd2c6970799422b7b216"},{"bytes":481660,"path":"conversationally-speaking/谈话的力量-第四章-中文全译.html","sha256":"8e34e53824dac5bfc7f286c6d9ee7df21c0429b7e238ca8593dd350de332eb3a"}],"id":"conversationally-speaking","title":"谈话的力量","version":"e6038d8950e4c4c5e1c2"},{"bytes":10404655,"directory":"atomic-habits","files":[{"bytes":426424,"path":"atomic-habits/bookmarks.html","sha256":"1fd474b2ff84bb8512b60132a4c0ff62ae21dcc915fee7b0148350e8e71a9743"},{"bytes":1143589,"path":"atomic-habits/chapter-1.html","sha256":"345de00c2484357b529026b1f4ff6077f28ee2d07862672c08ee66310048758e"},{"bytes":1718030,"path":"atomic-habits/chapter-2.html","sha256":"32313660e1d016c1bc2c51f8b97b8bbb50558b3c63763f1a8a5e3eacc4efe669"},{"bytes":1125970,"path":"atomic-habits/chapter-3.html","sha256":"9d2059d02662206e29d498ebfff3365bf90640038a209d65354c8821113c4897"},{"bytes":576775,"path":"atomic-habits/chapter-4.html","sha256":"011a45b758222fdf6d6ce94ed4bc2da0705c39c23edab7d1845cafc2d0deb951"},{"bytes":900011,"path":"atomic-habits/chapter-5.html","sha256":"2923b7f6f36d069e7673b48057a990b82a106ce237e965f8c4648a8a541fc8e8"},{"bytes":584789,"path":"atomic-habits/chapter-6.html","sha256":"4e524d86e60d089e72b7aa42788fd8594b7b6821ba20405c8049571f3ec578ff"},{"bytes":569707,"path":"atomic-habits/chapter-7.html","sha256":"89821c21a06d9eb36cacf1eeb41ce50d202ee590d81a9229c2fe548a7d4b40b0"},{"bytes":580532,"path":"atomic-habits/index.html","sha256":"dfac7cc526febbe59c5534abd4aeecaf133d2bd9a1b9b10dbd9f883ddc5479fc"},{"bytes":435204,"path":"atomic-habits/introduction.html","sha256":"7a7eb707cf9d3db246916b64ca0ea98aac673801deabbe4fe19627c0405ca5c4"},{"bytes":424179,"path":"atomic-habits/notes.html","sha256":"696b707e88d499fc7b59921685a44dca9fe91f3b927da2fb7178a4d6d493132a"},{"bytes":424209,"path":"atomic-habits/practice.html","sha256":"d18efa85f87261e66637d1ff28e71f2def69319026eb394ef881e2ed05aaa667"},{"bytes":427150,"path":"atomic-habits/reading-data.html","sha256":"d97e7527f945e63453ed58abeee70a24dd0abfab322473e930313ff27a4965d5"},{"bytes":424218,"path":"atomic-habits/review.html","sha256":"d74fa32cf50316c8ddc2b9a0dca884cd4efd4a81ab8f5ff2669a4714e79afacc"},{"bytes":643868,"path":"atomic-habits/search.html","sha256":"2bee6dd98c420f8c956d0989e3176af447897b784e684ff2f8bc79743ad20bbe"}],"id":"atomic-habits","title":"原子习惯","version":"6653623df092788f8d8a"}],"schema":1,"shell":[{"bytes":1453807,"path":"index.html","sha256":"cb2e5943827a2fa194f20427518fc70a13d4e8bde87ba29cfb6a9d2c7f86e6d9"},{"bytes":871805,"path":"notes.html","sha256":"a6ffcb46dd7e3b400004d7cd79c7a2f4dd7b6305959e720e4226fff3cc99e172"},{"bytes":871796,"path":"learn.html","sha256":"8b65af1324931ffb8e388083043b4e4d637c20d1f51787a9c54b0e31eaa52973"},{"bytes":771520,"path":"offline.html","sha256":"864bf85e43a38a9c37fcc8c2bb6273c765f5fff866d1372414c16317d2979cfc"}],"version":"d71dacf4808141e5c594"};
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
