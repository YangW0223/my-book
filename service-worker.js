/* Built with an immutable allowlist. Downloads commit only after every file verifies. */
'use strict';
const MANIFEST = {"books":[{"bytes":11730154,"directory":"conversationally-speaking","files":[{"bytes":466153,"path":"conversationally-speaking/bookmarks.html","sha256":"93e5d007bd48b05481c719890557fd43948c2efcb180fff5de18b3154bd9b7b7"},{"bytes":1075305,"path":"conversationally-speaking/index.html","sha256":"f8c8e31a0af1312a63a7d1543634e84cddae85a74fb090f1b0ec532c6c7b1677"},{"bytes":463908,"path":"conversationally-speaking/notes.html","sha256":"c2e9c4126b9abd54d4bd88cb53455be17f0b6ac757ea327e5e8a754b0fcfa38e"},{"bytes":463938,"path":"conversationally-speaking/practice.html","sha256":"35d1f813ceb847593d98246879fa4b7d4940a2ee7fe1f282bf1078b513788113"},{"bytes":466879,"path":"conversationally-speaking/reading-data.html","sha256":"a9779767f6f0c528873c823c9c14209d135f0df6c47e69b4eb1ff9eba87343ae"},{"bytes":463947,"path":"conversationally-speaking/review.html","sha256":"7d935280bf306de4492d422c2a03d5e956a23dca1dafc1806f401557703a648a"},{"bytes":774111,"path":"conversationally-speaking/search.html","sha256":"8676ff416f5162ce11cd8e890261e4c4e13e9a52de9788b38baff2d74765a0b1"},{"bytes":479036,"path":"conversationally-speaking/谈话的力量-作者序言-中文全译.html","sha256":"922cd5c228d08400c35fc49e2b6cbb1392e078a400e614d0a0a04be96f5a9688"},{"bytes":493403,"path":"conversationally-speaking/谈话的力量-第一章-中文全译.html","sha256":"e142464a1291bf14139b8d8f0c570f2eac820555f84b3578ed7dab0f5a5e81a6"},{"bytes":486556,"path":"conversationally-speaking/谈话的力量-第七章-中文全译.html","sha256":"eb44290e42af338005d36bcafd3157218816020882cef605481822ec8c86d307"},{"bytes":756813,"path":"conversationally-speaking/谈话的力量-第三章-中文全译.html","sha256":"f3abef77ee413f06f2df0068eeaf21147937f209955dcbee0033cdc6bd26b89f"},{"bytes":491061,"path":"conversationally-speaking/谈话的力量-第九章-中文全译.html","sha256":"deb85869a6a024cb865ef46a86045e85a0b85b231e8430f1f8718a1b8fb7b891"},{"bytes":547207,"path":"conversationally-speaking/谈话的力量-第二章-中文全译.html","sha256":"c2c02df5605dcdd8008b8a45c898e07e723827c59ed400b2e66c8e5620376ac4"},{"bytes":498840,"path":"conversationally-speaking/谈话的力量-第五章-中文全译.html","sha256":"a95c65b9f1d84aeb326f196db8a632d752b6e860a3e0b13953dcb5b015336898"},{"bytes":517964,"path":"conversationally-speaking/谈话的力量-第八章-中文全译.html","sha256":"dcd2f398f705e1eaca0959bde2d50eabe4a5008a4ab44bf08ef36636dad0c253"},{"bytes":487529,"path":"conversationally-speaking/谈话的力量-第六章-中文全译.html","sha256":"f4a891226406ba810195a7298d91c9f69b51c0ea269f38ab1c24b49f90bf85e2"},{"bytes":498952,"path":"conversationally-speaking/谈话的力量-第十一章-中文全译.html","sha256":"f0b2d1fa1896e56d357cc1dac124fa34895be0d7c13ce2330f0edfd50acd8f6d"},{"bytes":476704,"path":"conversationally-speaking/谈话的力量-第十三章-中文全译.html","sha256":"59d47190209756a439f7b77ce3d27279189f25f8d591351605046c4b81c42c5a"},{"bytes":842178,"path":"conversationally-speaking/谈话的力量-第十二章-中文全译.html","sha256":"6ff1ae814bec2f486afed4943000f34eebc72638308ede15c2d9d715b654c08b"},{"bytes":495903,"path":"conversationally-speaking/谈话的力量-第十章-中文全译.html","sha256":"43975c25d7ef2c6f685edbcef9c939fb4520d85a795b619f7d3400c70e07ab57"},{"bytes":483767,"path":"conversationally-speaking/谈话的力量-第四章-中文全译.html","sha256":"d46e4001597cdf118a5603aac6b657f3c15e702e63ba48f7805ae8fe561bc6dd"}],"id":"conversationally-speaking","title":"谈话的力量","version":"ab62b6572b6d9e05a9bb"},{"bytes":10438317,"directory":"atomic-habits","files":[{"bytes":428677,"path":"atomic-habits/bookmarks.html","sha256":"074e7a777a9ecd6a4e994e0c83c6d797b5dc0d4f6a1c5fc76f2f3110ae6b5142"},{"bytes":1146187,"path":"atomic-habits/chapter-1.html","sha256":"71c09658fad26c6e3b9295e9a91ebfa7e1d89cd2ec72d062da78e04802a656d8"},{"bytes":1720137,"path":"atomic-habits/chapter-2.html","sha256":"a95a5405c7d2d6857f8247e5626163e0e0b698e43f15576f690e12f4dffc012d"},{"bytes":1128077,"path":"atomic-habits/chapter-3.html","sha256":"81fba94fc4c540af8c5a580eb0522be000b16e7830bff11dffebd8c78acff200"},{"bytes":578882,"path":"atomic-habits/chapter-4.html","sha256":"2a65666ffe99f23f2f575f004ce2e3c8a487ce0c84bc7db00d16f5fc10dd8064"},{"bytes":902118,"path":"atomic-habits/chapter-5.html","sha256":"1c6bc613a06aad9673bcf302f6c35477b343d017bcb64a7d25ff18b7925634c5"},{"bytes":586896,"path":"atomic-habits/chapter-6.html","sha256":"9ab53eda34dd38883361e8077656a0c69ec9eb6aa545cb4d36a63a821bb7650a"},{"bytes":571796,"path":"atomic-habits/chapter-7.html","sha256":"03663fe520d96616009861b9469b92ea53d023207eb01693f1ab2877fa2fa64c"},{"bytes":582785,"path":"atomic-habits/index.html","sha256":"5b5b26623521c303990b93c2563c0fae346326a53d6578f639ed9fe07396477d"},{"bytes":437317,"path":"atomic-habits/introduction.html","sha256":"65de8aa7ee50892aba86f6fa014e1c31ab3bc661f712e0ee173b63a1e2a99a5a"},{"bytes":426432,"path":"atomic-habits/notes.html","sha256":"4e54cab22dd8bdd45d663cea22e0b951b9dd4da3b49cb56658c90470a7336fa1"},{"bytes":426462,"path":"atomic-habits/practice.html","sha256":"db556bf6f9e3fe07cff7ec8981dfc0cf4877492cdbb8f1893ce1f5098dc85aa8"},{"bytes":429403,"path":"atomic-habits/reading-data.html","sha256":"634fa7c83456f2832dec6259d4af662bf9143bf857305bbc23e2efce35b8fa52"},{"bytes":426471,"path":"atomic-habits/review.html","sha256":"13991b665801f299fc76635680b8b341f379bd743a1a2183c3ededeec43740f0"},{"bytes":646677,"path":"atomic-habits/search.html","sha256":"334595005f9459300a3838ddda7dd42559574fcbff96f3e0e7ecb96587f49319"}],"id":"atomic-habits","title":"原子习惯","version":"b8282da0561590256afa"}],"schema":1,"shell":[{"bytes":1457314,"path":"index.html","sha256":"77fc5a80a471fc5ce0fb70754cd5e691b2cf9da5d759d4acd3e154eeb6b37d7e"},{"bytes":875108,"path":"notes.html","sha256":"90a9bad48c77dc22b09cf22bc98dd7f4dea6fe2589c9f56bf753f81b4fec6135"},{"bytes":875099,"path":"learn.html","sha256":"5289a56144633a0feb21d270f1e9da5f79899c1d6a9a52465495d9750bfa4679"},{"bytes":771666,"path":"offline.html","sha256":"dc2535fc64acc524f7bb69af9ead2562cb9fa34a5c18c526ec3c6a837519658a"}],"version":"28b100c03389e5e86da2"};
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
