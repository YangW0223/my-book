/* Built with an immutable allowlist. Downloads commit only after every file verifies. */
'use strict';
const MANIFEST = null /* OFFLINE_MANIFEST */;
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
