/* Run: node tools/test_reader_store.cjs. No package installation required. */
'use strict';
const assert = require('node:assert/strict');
require('../shared/reader/reader-study-store.js');
require('../shared/reader/reader-store.js');

const catalogue = [{id: 'chapter-1', label: '第一章', title: '测试', href: './chapter-1.html', sections: [
  {id: 'chapter-start', title: '开始'}, {id: 'section-1', title: '小节'}
]}];
const backing = new Map();
const storage = {getItem: key => backing.has(key) ? backing.get(key) : null, setItem: (key, value) => backing.set(key, value)};
let now = 1000;
const create = (bookId = 'sample-book', extra = {}) => ReaderStore.create(catalogue, {bookId, title: '测试书', storage, now: () => now, ...extra});
let store = create();
store.saveProgress('chapter-1', {sectionId: 'section-1', sectionFraction: 0.4, percent: 40});
store.setRead('chapter-1', true);
store.addBookmark('chapter-1', 'section-1', '我的书签');

// Original v1 records had no annotations and the first release had no theme.
const legacy = store.snapshot();
legacy.schemaVersion = 1;
delete legacy.annotations;
delete legacy.deletedAnnotations;
delete legacy.annotationsClearedAt;
delete legacy.preferences.theme;
backing.set(store.key, JSON.stringify(legacy));
store = create();
assert.equal(store.key, 'sample-book:reader:v1');
assert.equal(store.snapshot().schemaVersion, 3);
assert.equal(store.snapshot().bookmarks.length, 1);
assert.equal(store.snapshot().lastRead.percent, 40);
assert.equal(store.snapshot().preferences.theme, 'light');
assert.equal(store.snapshot().readState['chapter-1'].completed, true);

now += 100;
const added = store.upsertAnnotation({chapterId: 'chapter-1', sectionId: 'section-1', quote: '你好世界', note: '自己的理解', color: 'yellow', locator: {start: 10, end: 14, prefix: '之前', suffix: '之后'}});
assert.equal(added.saved, true);
assert.equal(create().snapshot().annotations.length, 1);
const backup = store.exportData();
now += 100;
store.removeAnnotation(added.annotation.id);
store.mergeImport(backup);
assert.equal(store.snapshot().annotations.length, 0, 'older backups must not resurrect deleted notes');
now += 100;
store.restoreAnnotation(added.annotation);
store.mergeImport(legacy);
assert.equal(store.snapshot().annotations.length, 1, 'a v1 backup must not erase new notes');
const createdAt = store.snapshot().annotations[0].createdAt;
now += 100;
store.upsertAnnotation({...store.snapshot().annotations[0], note: '修改后的理解'});
assert.equal(store.snapshot().annotations[0].createdAt, createdAt);
assert.equal(create().snapshot().annotations[0].note, '修改后的理解');

const other = create('other-book');
assert.equal(other.snapshot().annotations.length, 0);
assert.throws(() => other.previewImport(backup), /不属于/);
assert.throws(() => store.upsertAnnotation({chapterId: 'chapter-1', sectionId: 'section-1', quote: '你好', note: '', locator: {start: 10, end: 99, prefix: '', suffix: ''}}), /长度/);
assert.throws(() => store.previewImport(JSON.stringify({...backup, annotations: [{...added.annotation, id: '__proto__'}]})), /标识/);
assert.throws(() => store.upsertAnnotation({chapterId: 'other-chapter', sectionId: 'section-1', note: '错误章节'}), /章节/);

const rawBefore = backing.get(store.key);
backing.set(store.key, '{broken');
const broken = create();
broken.setRead('chapter-1', false);
assert.equal(backing.get(store.key), '{broken', 'corrupt records must remain untouched');
assert.equal(broken.status().corrupt, true);
backing.set(store.key, rawBefore);

const blocked = create('sample-book', {storage: {getItem: () => null, setItem: () => {throw new Error('quota');}}});
const memory = blocked.upsertAnnotation({chapterId: 'chapter-1', sectionId: 'section-1', note: '不能持久化也能导出'});
assert.equal(memory.saved, false);
assert.equal(blocked.exportData().annotations.length, 1);
assert.equal(blocked.status().persistent, false);

now += 100;
store.clearAnnotations();
store.mergeImport(backup);
assert.equal(store.snapshot().annotations.length, 0, 'clear tombstones must survive an older backup');
assert.equal(store.snapshot().bookmarks.length, 1, 'clearing notes must preserve bookmarks');

console.log('PASS: v1 migration; stable keys; progress/read state/bookmarks retained; v2 notes round-trip; edit timestamps; deletion/clear tombstones; v1 merge; per-book isolation; invalid records rejected; corrupt storage protected; memory-only export.');

// A valid file on each side does not imply their union is valid. Reject the
// entire operation before either memory or storage changes; never truncate it.
const wideCatalogue = [{...catalogue[0], sections: Array.from({length: 4000}, (_, index) => ({id: 's-' + index, title: '小节 ' + index}))}];
const emptyRecord = ReaderStore.create(wideCatalogue, {bookId: 'capacity-book', storage: null, now: () => 100000}).snapshot();
const clone = value => JSON.parse(JSON.stringify(value));
const notes = (start, length, text = '笔记') => Array.from({length}, (_, index) => ({
  id: 'n-' + (start + index), chapterId: 'chapter-1', sectionId: 's-0', quote: '', note: text, locator: null, color: 'yellow', createdAt: 100, updatedAt: 100
}));
const bookmarks = (start, length) => Array.from({length}, (_, index) => ({
  id: 'chapter-1:s-' + (start + index), chapterId: 'chapter-1', sectionId: 's-' + (start + index), title: '书签', createdAt: 100, updatedAt: 100
}));
function capacityStore(initial = emptyRecord) {
  let raw = JSON.stringify(initial), writes = 0;
  const storage = {getItem: () => raw, setItem: (key, value) => {raw = value; writes += 1;}};
  const store = ReaderStore.create(wideCatalogue, {bookId: 'capacity-book', storage, now: () => 100000});
  return {store, raw: () => raw, writes: () => writes, externalWrite: value => {raw = JSON.stringify(value);}};
}
function rejectsMergeWithoutChanges(left, right, message) {
  const fixture = capacityStore(left);
  const memoryBefore = fixture.store.snapshot(), diskBefore = fixture.raw();
  assert.doesNotThrow(() => fixture.store.previewImport(right), 'both input files are independently valid');
  assert.throws(() => fixture.store.mergeImport(right), message);
  assert.deepEqual(fixture.store.snapshot(), memoryBefore, 'a rejected merge must leave memory unchanged');
  assert.equal(fixture.raw(), diskBefore, 'a rejected merge must leave storage unchanged');
  assert.equal(fixture.writes(), 0);
}
rejectsMergeWithoutChanges({...clone(emptyRecord), annotations: notes(0, 2000)}, {...clone(emptyRecord), annotations: notes(1000, 2000)}, /笔记超过 2000/);
rejectsMergeWithoutChanges({...clone(emptyRecord), bookmarks: bookmarks(0, 1500)}, {...clone(emptyRecord), bookmarks: bookmarks(1000, 1500)}, /书签超过 2000/);
const deletedBookmarks = (start, count) => Object.fromEntries(bookmarks(start, count).map(item => [item.id, 100]));
rejectsMergeWithoutChanges({...clone(emptyRecord), deletedBookmarks: deletedBookmarks(0, 1500)}, {...clone(emptyRecord), deletedBookmarks: deletedBookmarks(1000, 1500)}, /书签删除记录超过 2000/);
const deletedNotes = (start, count) => Object.fromEntries(Array.from({length: count}, (_, index) => ['n-' + (start + index), 100]));
rejectsMergeWithoutChanges({...clone(emptyRecord), deletedAnnotations: deletedNotes(0, 15000)}, {...clone(emptyRecord), deletedAnnotations: deletedNotes(10000, 15000)}, /笔记删除记录超过 20000/);

const unicodeNote = '阅读'.repeat(2000);
rejectsMergeWithoutChanges({...clone(emptyRecord), annotations: notes(0, 350, unicodeNote)}, {...clone(emptyRecord), annotations: notes(350, 350, unicodeNote)}, /超过 8 MB/);
const oversizedUtf8 = JSON.stringify({...clone(emptyRecord), annotations: notes(0, 1000, unicodeNote)});
assert.ok(oversizedUtf8.length < 8 * 1024 * 1024);
assert.ok(Buffer.byteLength(oversizedUtf8, 'utf8') > 8 * 1024 * 1024);
assert.throws(() => capacityStore().store.previewImport(oversizedUtf8), /超过 8 MB/, 'measure UTF-8 bytes, not JavaScript code units');

// Fill to just below the export limit, then prove a local edit also rolls back.
let nearLimit, lower = 1, upper = 4000;
while (lower <= upper) {
  const length = Math.floor((lower + upper) / 2);
  const candidate = {...clone(emptyRecord), annotations: notes(0, 700, '中'.repeat(length))};
  if (Buffer.byteLength(JSON.stringify({...candidate, exportedAt: Number.MAX_SAFE_INTEGER}, null, 2), 'utf8') <= 8 * 1024 * 1024) {
    nearLimit = candidate; lower = length + 1;
  } else upper = length - 1;
}
const full = capacityStore(nearLimit);
const fullBefore = full.store.snapshot(), fullRaw = full.raw();
assert.throws(() => full.store.upsertAnnotation({chapterId: 'chapter-1', sectionId: 's-0', note: '中'.repeat(10000)}), /超过 8 MB/);
assert.deepEqual(full.store.snapshot(), fullBefore);
assert.equal(full.raw(), fullRaw);
const fullExport = full.store.exportData();
assert.ok(Buffer.byteLength(JSON.stringify(fullExport, null, 2), 'utf8') <= 8 * 1024 * 1024);
assert.doesNotThrow(() => capacityStore().store.previewImport(JSON.stringify(fullExport, null, 2)), 'every generated download must be importable');

// A second tab can hold an independently valid but conflicting set. Protect
// both versions, block persistence, and keep export available for this page.
const tab = capacityStore({...clone(emptyRecord), annotations: notes(0, 1500)});
const otherTab = {...clone(emptyRecord), annotations: notes(1500, 1500)};
const localBefore = tab.store.snapshot();
tab.externalWrite(otherTab);
const otherRaw = tab.raw();
assert.equal(tab.store.refresh().persistent, false);
assert.deepEqual(tab.store.snapshot(), localBefore);
assert.equal(tab.store.saveProgress('chapter-1', {sectionId: 's-0', sectionFraction: 0, percent: 0}).saved, false);
assert.equal(tab.raw(), otherRaw);
assert.equal(tab.store.exportData().annotations.length, 1500);
assert.equal(tab.raw(), otherRaw, 'exporting must not overwrite the other tab');

// The root shelf only calls constructor, refresh, snapshot and status. None of
// those calls may migrate v1 records on disk or create a storage key.
const readOnly = capacityStore({...clone(emptyRecord), schemaVersion: 1});
const readOnlyRaw = readOnly.raw();
readOnly.store.refresh(); readOnly.store.snapshot(); readOnly.store.status();
assert.equal(readOnly.writes(), 0);
assert.equal(readOnly.raw(), readOnlyRaw);

console.log('PASS: annotation/bookmark/deletion union limits; atomic rejection; UTF-8 and pretty JSON export limits; local-edit rollback; importable near-limit export; conflicting-tab protection; read-only shelf integration.');
