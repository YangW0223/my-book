/* Run: node tools/test_reader_study.cjs. Covers migrations and learning records. */
'use strict';
const assert = require('node:assert/strict');
require('../shared/reader/reader-study-store.js');
require('../shared/reader/reader-store.js');
const catalogue = [{id:'chapter-1',label:'第一章',title:'测试章节',href:'./chapter.html',sections:[{id:'chapter-start',title:'开篇'},{id:'section-1',title:'小节'}]}];
let clock = new Date(2026,11,10,23,40).getTime();
const values = new Map();
let writes = 0;
const storage = {getItem:key=>values.get(key) ?? null,setItem:(key,value)=>{writes++;values.set(key,value);}};
const create=(bookId='study-book',extra={})=>ReaderStore.create(catalogue,{bookId,title:'学习用书',storage,now:()=>clock,...extra});
const tick=()=>{clock+=10;};
const studyKeys=['reviewItems','reviewsClearedAt','deletedReviews','deletedReviewSources','practiceItems','practiceLogs','practicesClearedAt','deletedPractices','deletedPracticeLogs'];
const store=create();
store.saveProgress('chapter-1',{sectionId:'section-1',sectionFraction:.3,percent:40});
const annotation=store.upsertAnnotation({chapterId:'chapter-1',sectionId:'section-1',quote:'原文片段',note:'我的理解',locator:{start:0,end:4,prefix:'',suffix:''}}).annotation;
const v2=store.snapshot();v2.schemaVersion=2;studyKeys.forEach(key=>delete v2[key]);
values.set(store.key,JSON.stringify(v2));const countBefore=writes;
const upgraded=create();
assert.equal(writes,countBefore,'reading a v2 store must not write it');
assert.equal(upgraded.key,'study-book:reader:v1');
assert.equal(upgraded.snapshot().schemaVersion,3);
assert.deepEqual(upgraded.snapshot().deletedReviewSources,{});
assert.equal(upgraded.snapshot().annotations.length,1);
assert.equal(upgraded.snapshot().progress['chapter-1'].percent,40);
const v1={...v2,schemaVersion:1};delete v1.annotations;delete v1.annotationsClearedAt;delete v1.deletedAnnotations;
assert.equal(upgraded.previewImport(v1).data.schemaVersion,3);
assert.deepEqual(upgraded.previewImport(v1).data.deletedReviewSources,{});
tick();
const r=upgraded.upsertReview({chapterId:'chapter-1',sectionId:'section-1',source:'section',sourceId:'chapter-1:section-1',prompt:'这一节的要点是什么？'}).review;
assert.equal(r.dueDate,'2026-12-10');
assert.equal(upgraded.upsertReview({chapterId:'chapter-1',sectionId:'section-1',source:'bookmark',sourceId:'chapter-1:section-1',prompt:'同一小节'}).review.id,r.id);
assert.equal(upgraded.snapshot().reviewItems.length,1);
tick();
upgraded.scheduleReview(r.id,{days:1});
assert.equal(upgraded.snapshot().reviewItems[0].dueDate,'2026-12-11');
assert.equal(upgraded.snapshot().reviewItems[0].reviewCount,1);
tick();upgraded.scheduleReview(r.id,{mastered:true});
assert.equal(upgraded.snapshot().reviewItems[0].status,'mastered');
tick();upgraded.scheduleReview(r.id,{days:0});
assert.equal(upgraded.snapshot().reviewItems[0].status,'active');
assert.equal(upgraded.snapshot().reviewItems[0].reviewCount,2,'reactivation is not another completed review');
const sourceReview=upgraded.upsertReview({chapterId:'chapter-1',sectionId:'section-1',source:'annotation',sourceId:annotation.id,prompt:'解释这段话',quote:annotation.quote,answer:annotation.note}).review;
upgraded.removeAnnotation(annotation.id);
assert.equal(upgraded.snapshot().reviewItems.find(item=>item.id===sourceReview.id).answer,'我的理解','source deletion must preserve the review snapshot');
const prior=upgraded.exportData();tick();const removedReview=upgraded.removeReview(r.id).review;upgraded.mergeImport(prior);
assert(!upgraded.snapshot().reviewItems.some(item=>item.id===r.id));
tick();upgraded.restoreReview(removedReview);assert(upgraded.snapshot().reviewItems.some(item=>item.id===r.id));
tick();const practice=upgraded.upsertPractice({chapterId:'chapter-1',sectionId:'section-1',title:'自己的练习目标'}).practice;
const log=upgraded.upsertPracticeLog({practiceId:practice.id,date:'2026-12-10',note:'今天尝试了一个开放式问题',rating:'okay'}).log;
const second=upgraded.upsertPracticeLog({practiceId:practice.id,date:'2026-12-10',note:'晚些时候再次练习',rating:'good'}).log;
assert.equal(upgraded.snapshot().practiceLogs.length,2,'multiple real practices on one day are retained');
assert.equal(upgraded.snapshot().practiceItems[0].status,'active','logging never auto-completes a practice');
tick();upgraded.setPracticeCompleted(practice.id,true);assert.equal(upgraded.snapshot().practiceItems[0].status,'completed');
tick();upgraded.setPracticeCompleted(practice.id,false);
const beforeDelete=upgraded.exportData();tick();const removed=upgraded.removePractice(practice.id);
assert.equal(upgraded.snapshot().practiceItems.length,0);assert.equal(upgraded.snapshot().practiceLogs.length,0);
upgraded.mergeImport(beforeDelete);assert.equal(upgraded.snapshot().practiceLogs.length,0,'old backups must not resurrect child logs');
assert.throws(()=>upgraded.restorePracticeLog(log),/所属练习已删除/);
tick();upgraded.restorePractice({practice:removed.practice,logs:removed.logs});
assert.equal(upgraded.snapshot().practiceItems.length,1);assert.equal(upgraded.snapshot().practiceLogs.length,2);
// A pre-deletion log that was not in this tab must not reappear after a restore.
const unseen={...beforeDelete,practiceLogs:[{...log,id:'l-previously-unseen'}]};
upgraded.mergeImport(unseen);assert(!upgraded.snapshot().practiceLogs.some(item=>item.id==='l-previously-unseen'));
const roundtrip=upgraded.exportData();const exported=JSON.parse(JSON.stringify(roundtrip));assert.equal(exported.schemaVersion,3);
const summary=upgraded.previewImport(JSON.stringify(exported)).summary;
assert.equal(summary.reviews,2);assert.equal(summary.practices,1);assert.equal(summary.practiceLogs,2);
assert.throws(()=>create('another-book').mergeImport(exported),/不属于/);
const invalid={...exported,practiceLogs:[{...log,practiceId:'missing-target'}]};assert.throws(()=>upgraded.previewImport(invalid),/缺少所属/);
assert.throws(()=>upgraded.upsertPracticeLog({practiceId:practice.id,date:'2026-02-30',note:'错误日期'}),/日期无效/);
assert.throws(()=>upgraded.upsertReview({chapterId:'chapter-1',sectionId:'section-1',source:'annotation',sourceId:'__proto__',prompt:'危险标识'}),/标识无效/);
const beforeBad=JSON.stringify(upgraded.snapshot());const rawBefore=values.get(upgraded.key);
const overflow={...exported,reviewItems:Array.from({length:2000},(_,i)=>({...r,id:'r-max-'+i,source:'manual',sourceId:'r-max-'+i}))};
assert.throws(()=>upgraded.mergeImport(overflow),/数量上限/);
assert.equal(JSON.stringify(upgraded.snapshot()),beforeBad);assert.equal(values.get(upgraded.key),rawBefore);
const offline=create('memory-book',{storage:{getItem:()=>null,setItem:()=>{throw Error('quota');}}});
const memoryPractice=offline.upsertPractice({chapterId:'chapter-1',sectionId:'section-1',title:'本页临时目标'});
assert.equal(memoryPractice.saved,false);assert.equal(offline.exportData().practiceItems.length,1);
tick();upgraded.clearReviews();upgraded.clearPractices();upgraded.mergeImport(exported);
assert.equal(upgraded.snapshot().reviewItems.length,0);assert.equal(upgraded.snapshot().practiceItems.length,0);assert.equal(upgraded.snapshot().practiceLogs.length,0);
assert.equal(upgraded.snapshot().progress['chapter-1'].percent,40);

const reviewInput={chapterId:'chapter-1',sectionId:'section-1',source:'section',sourceId:'chapter-1:section-1',prompt:'原来的问题'};
// The same source may have distinct IDs in independently created backups.
{
  const local=create('review-alias'), first=local.upsertReview(reviewInput).review;
  const original=local.exportData();
  tick();const alias={...first,id:'r-second-copy',prompt:'另一页的副本',createdAt:clock,updatedAt:clock};
  local.mergeImport({...original,reviewItems:[alias]});
  assert.equal(local.snapshot().reviewItems[0].id,alias.id);
  tick();const oldEdit={...first,prompt:'删除前另一页尚未合并的编辑',updatedAt:clock};
  const priorDelete={...original,reviewItems:[oldEdit]};
  tick();const deleted=local.removeReview(alias.id).review;
  const sourceDeletedAt=local.snapshot().deletedReviewSources['section:chapter-1:section-1'];
  local.mergeImport(priorDelete);
  assert.equal(local.snapshot().reviewItems.length,0,'an older alias must not resurrect a deleted source');
  tick();local.restoreReview(deleted);
  assert.equal(local.snapshot().reviewItems[0].id,alias.id);
  assert.equal(local.snapshot().deletedReviewSources['section:chapter-1:section-1'],sourceDeletedAt,'single undo retains the source tombstone');
  local.mergeImport(priorDelete);
  assert.equal(local.snapshot().reviewItems.length,1);
  assert.equal(local.snapshot().reviewItems[0].id,alias.id);
  tick();local.removeReview(alias.id);
  const added=local.upsertReview({...reviewInput,prompt:'主动重新添加'}).review;
  assert.notEqual(added.id,alias.id,'adding again creates a new record, distinct from undo');
  assert.equal(added.reviewCount,0);
  local.mergeImport(priorDelete);
  assert.equal(local.snapshot().reviewItems[0].prompt,'主动重新添加');
  const beforeClear=local.exportData();tick();local.clearReviews();local.mergeImport(beforeClear);local.mergeImport(priorDelete);
  assert.equal(local.snapshot().reviewItems.length,0,'clear prevents both known and unknown older aliases returning');
  assert.equal(create('review-alias').status().corrupt,false);
}

// A supplied timestamp must not allow a successful write that cannot be reopened.
{
  const local=create('invalid-review-time'), before=local.snapshot(), rawBefore=values.get(local.key);
  assert.throws(()=>local.upsertReview({...reviewInput,lastReviewedAt:clock+1000}),/最近复习时间不能晚于/);
  assert.deepEqual(local.snapshot(),before);assert.equal(values.get(local.key),rawBefore);
  assert.equal(create('invalid-review-time').status().corrupt,false);
}

// Check the draft version inside the mutation, after pulling another page's data.
{
  const firstPage=create('review-draft'), draft=firstPage.upsertReview(reviewInput).review;
  const otherPage=create('review-draft');tick();const scheduled=otherPage.scheduleReview(draft.id,{days:3}).review;
  const rawBefore=values.get(firstPage.key);
  assert.throws(()=>firstPage.upsertReview({...draft,prompt:'旧草稿的新文字'}),/其他页面更新/);
  assert.equal(values.get(firstPage.key),rawBefore);
  assert.deepEqual(create('review-draft').snapshot().reviewItems[0],scheduled,'rejected draft preserves the schedule and review count');
  firstPage.refresh();
  const edited=firstPage.upsertReview({...firstPage.snapshot().reviewItems[0],prompt:'基于最新版本编辑'}).review;
  for (const field of ['reviewCount','lastReviewedAt','status','dueDate']) assert.equal(edited[field],scheduled[field]);
}
{
  const firstPage=create('practice-draft');
  const goalDraft=firstPage.upsertPractice({chapterId:'chapter-1',sectionId:'section-1',title:'原来的目标'}).practice;
  const logDraft=firstPage.upsertPracticeLog({practiceId:goalDraft.id,note:'原来的心得'}).log;
  const otherPage=create('practice-draft');tick();
  const newerGoal=otherPage.upsertPractice({id:goalDraft.id,title:'另一页的新目标',status:'completed'}).practice;
  const newerLog=otherPage.upsertPracticeLog({id:logDraft.id,note:'另一页的新心得',rating:'good'}).log;
  const rawBefore=values.get(firstPage.key);
  assert.throws(()=>firstPage.upsertPractice({...goalDraft,title:'旧草稿保存目标'}),/其他页面更新/);
  assert.throws(()=>firstPage.upsertPracticeLog({...logDraft,note:'旧草稿保存心得'}),/其他页面更新/);
  assert.equal(values.get(firstPage.key),rawBefore);
  const persisted=create('practice-draft').snapshot();
  assert.deepEqual(persisted.practiceItems[0],newerGoal);
  assert.deepEqual(persisted.practiceLogs[0],newerLog);
  firstPage.refresh();
  const editedGoal=firstPage.upsertPractice({...newerGoal,title:'根据最新版本修改目标'}).practice;
  const editedLog=firstPage.upsertPracticeLog({...newerLog,note:'根据最新版本修改心得'}).log;
  assert.equal(editedGoal.status,'completed');assert.equal(editedLog.rating,'good');
}

// Undo in an older page must not replace a record already restored and edited.
{
  const firstPage=create('review-undo'), original=firstPage.upsertReview(reviewInput).review;
  tick();firstPage.removeReview(original.id);
  const otherPage=create('review-undo');tick();otherPage.restoreReview(original);
  const newer=otherPage.upsertReview({...otherPage.snapshot().reviewItems[0],prompt:'另一页的新问题'}).review;
  const restored=firstPage.restoreReview(original).review;
  assert.deepEqual(restored,newer);
  assert.deepEqual(create('review-undo').snapshot().reviewItems[0],newer);
}
{
  const firstPage=create('practice-undo');
  const practice=firstPage.upsertPractice({chapterId:'chapter-1',sectionId:'section-1',title:'旧目标'}).practice;
  const log=firstPage.upsertPracticeLog({practiceId:practice.id,note:'旧日志'}).log;
  const missing=firstPage.upsertPracticeLog({practiceId:practice.id,note:'撤销时需要补回的日志'}).log;
  tick();const removed=firstPage.removePractice(practice.id);
  const otherPage=create('practice-undo');tick();otherPage.restorePractice({practice:removed.practice,logs:[log]});
  const newerPractice=otherPage.upsertPractice({id:practice.id,title:'另一页的新目标'}).practice;
  const newerLog=otherPage.upsertPracticeLog({id:log.id,note:'另一页的新日志'}).log;
  const restored=firstPage.restorePractice({practice:removed.practice,logs:removed.logs});
  assert.deepEqual(restored.practice,newerPractice);
  assert.deepEqual(restored.logs.find(item=>item.id===log.id),newerLog);
  assert.equal(restored.logs.find(item=>item.id===missing.id).note,missing.note,'target undo fills only missing logs');
  tick();otherPage.removePracticeLog(missing.id);
  firstPage.restorePractice({practice:removed.practice,logs:removed.logs});
  assert(!firstPage.snapshot().practiceLogs.some(item=>item.id===missing.id),'old target undo preserves a later individual log deletion');
  tick();const removedLog=firstPage.removePracticeLog(log.id).log;
  otherPage.restorePracticeLog(removedLog);
  const latest=otherPage.upsertPracticeLog({id:log.id,note:'随后再次编辑的日志'}).log;
  assert.deepEqual(firstPage.restorePracticeLog(removedLog).log,latest);
  assert.deepEqual(create('practice-undo').snapshot().practiceLogs[0],latest);
}

// Source tombstones participate in validation, logical clocks and atomic limits.
{
  const local=create('source-tombstones'), base=local.snapshot(), source='section:chapter-1:section-1';
  for (const key of ['annotationX','bookmark:chapter-1:section-1','section:missing:section-1','manual:__proto__']) {
    assert.throws(()=>local.previewImport({...base,deletedReviewSources:{[key]:clock}}));
  }
  assert.throws(()=>local.previewImport({...base,deletedReviewSources:{[source]:-1}}),/时间无效/);
  const future=clock+1000;
  local.mergeImport({...base,deletedReviewSources:{[source]:future}});
  const readded=local.upsertReview(reviewInput).review;
  assert(readded.updatedAt>future,'new records must advance beyond source tombstones');
  assert.equal(create('source-tombstones').snapshot().reviewItems[0].id,readded.id);
  const tooMany={...base,deletedReviewSources:Object.fromEntries(Array.from({length:20000},(_,i)=>['manual:r-capacity-'+i,clock]))};
  const before=local.snapshot(),rawBefore=values.get(local.key);
  assert.throws(()=>local.mergeImport(tooMany),/删除记录超过/);
  assert.deepEqual(local.snapshot(),before);assert.equal(values.get(local.key),rawBefore);
}

console.log('PASS: v1/v2→v3 read-only migration; stable keys; source deduplication and source tombstones; local-calendar scheduling; manual completion; source-note snapshots; review deletion/undo; stale-draft rejection; concurrent undo preserves newer records; multiple daily logs; practice cascade deletion/undo; parent tombstones; old-backup protection; v3 export/import; per-book isolation; invalid times/dates/orphans rejected; atomic record and source-tombstone capacity rollback; memory-only export.');
