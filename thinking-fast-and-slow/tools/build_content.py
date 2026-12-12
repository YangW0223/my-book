"""Render the reviewed Chinese reading data, then run tools/build_site.py from the repository root."""
from pathlib import Path
import re,json,sys,hashlib
from html import escape as h
from figures import tab,graph
ROOT=Path(__file__).resolve().parents[1]
D=json.loads((ROOT/'reading-data.json').read_text('utf8'))
M=json.loads((ROOT/'content-manifest.json').read_text('utf8'))
assert len(D)==len(M['entries'])==55
assert sum(len(s['blocks']) for s in D)==4144
for sec,entry in zip(D,M['entries']):
 assert sec['id']==entry['id'] and sec['sha256']==entry['translationArchive']['sha256'] and entry['independentReviewStatus']=='approved'
 assert len(sec['blocks'])==entry['sourceBlockCount']
U=[s['id'] for s in D]
S={s['id']:s for s in D}
B={b['id']:b for s in D for b in s['blocks']}
assert len(B)==4144
names={'front-matter':'书前资料','table-of-contents':'原书目录','introduction':'导言','conclusions':'结语','appendix-a':'附录 A','appendix-b':'附录 B','acknowledgments':'致谢','notes':'尾注','index':'索引','about-the-author':'作者','also-by':'书目','newsletter':'出版方'}
def fileid(u):return {'notes':'author-notes','index':'subject-index'}.get(u,u)
def label(u):return names.get(u,S[u]['name'].split(' · ')[0])
def title(u):return S[u]['name'].split(' · ')[-1]
def href(u,k=''):return './'+fileid(u)+'.html'+('#'+k if k else '')
def anchor(u,k,s):return f'<a href="{href(u,k)}">{s}</a>'
def fmt(s):return re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',h(s),flags=re.S)
def page(t,body):return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+h(t)+' · 思考，快与慢</title><link rel="stylesheet" href="./assets/reading.css"></head><body><main class="main">'+body+'</main></body></html>'
def figure(b):
 k=b['id'];s=b['zh'];g=graph(k)
 if k=='chapter-1-004':return '<p class="editorial">图像说明　原书此处是一位深色头发、眉头紧锁、神情愤怒的年轻女子的照片。</p>'
 if k=='about-the-author-002':return '<p class="editorial">原书此处为丹尼尔·卡尼曼的肖像。此版未收录照片。</p>'
 if k=='chapter-17-051':return '<hr>'
 if k=='chapter-15-064':
  t=b['imageTextZh'];return tab([['按百分比估计','按人数估计']]+list(zip(t['left'],t['right'])))
 if k in ['chapter-29-030','chapter-25-029']:
  rows=[]
  for part in s.split('】')[1].rstrip('。').split('。' if k=='chapter-29-030' else '。'):
   for item in part.split('；'):
    a,v=item.split('：');rows.append([a]+v.split('，'))
  assert len(rows)==2 and len(rows[0])==len(rows[1])
  return tab(list(zip(*rows)))
 if k=='chapter-29-043':
  x=[r.split('：',1)[1] for r in s.split('。')[1:5]]
  return tab([['概率','收益','损失'],['高概率（确定性效应）',*x[:2]],['低概率（可能性效应）',*x[2:]]])
 if k=='chapter-25-031':return tab([['选项','心理效用'],['有相同的概率拥有100万或700万','(10 + 84)/2 = 47'],['确定拥有400万','60']])
 if k=='chapter-27-035':return tab([['卖家','选择者','买家'],['7.12美元','3.12美元','2.87美元']])
 if k=='chapter-31-027':return tab([[c.strip() for c in l.strip('| ').split('|')] for l in s.splitlines() if l.startswith('|') and '---' not in l])
 if b.get('tableRows'):
  rows=b['tableRows']
  if k=='chapter-15-045':rows[0][0]='餐具种类'
  return tab(rows)+('<p class="caption">表1</p>' if k=='chapter-9-012' else '')
 if k=='chapter-28-005':return '<p class="editorial">图像说明　'+h(s.split('】',1)[1])+'</p>'
 if not g:return ''
 extra=''
 if k=='chapter-1-055':extra='<p>'+fmt(s.split('【')[0])+'</p>'
 if k=='chapter-4-031':cap='中文趋势示意 · 实心点代表眼睛图片周，空心点代表花朵图片周。点位仅示意。'
 elif k in ('chapter-38-004','chapter-35-013'):cap='中文趋势示意 · 曲线仅示意变化，不能用于读取精确数据。'
 else:cap='中文示意图'
 if s.startswith('【') and '】' in s and not s.endswith('】'):cap+='　'+s.split('】',1)[1]
 return extra+'<figure>'+g+'<figcaption>'+h(cap)+'</figcaption></figure>'
def block(u,i,b):
 k=b['id'];s=b['zh'];role=b['role'];sty=b['style'];to=b.get('to',[]);v=fmt(s);c='';tag='p';extra=''
 if b.get('translatorNote'):
  note=fmt(b['translatorNote']);note=re.sub(r'https?://[a-zA-Z0-9./_~%#?=:-]+',lambda m:'<a href="'+m[0]+'">'+m[0]+'</a>',note)
  extra='<details class="tn"><summary>译注 · '+k+'</summary><p>'+note+'</p></details>'
 if u=='table-of-contents' and i==2:to=[(u,'table-of-contents-014')]
 if u=='table-of-contents' and i==70:to=[(u,'table-of-contents-014')]
 if u=='table-of-contents' and to:
  v=anchor(*to[0],v);c='entry'
 elif to:
  for a,d in to:
   if B[d]['role']=='footnote':
    v=re.sub(r'(?<!\*)\*(?!\*)',lambda _:anchor(a,d,'<sup>∗</sup>'),v,count=1) if '*' in v else v+anchor(a,d,'<sup>∗</sup>')
   elif role in ['footnote','appendix-endnote']:v+=' '+anchor(a,d,'↩ 返回正文')
   elif B[d]['role']=='appendix-endnote':
    no=str(int(d[-3:])-73);sym=no.translate(str.maketrans('0123456789','⁰¹²³⁴⁵⁶⁷⁸⁹'))
    v=v.replace(sym,anchor(a,d,sym),1) if sym in v else v+anchor(a,d,'<sup>['+no+']</sup>')
   else:v+=' <span class="source">'+anchor(a,d,'→ '+label(a))+'</span>'
 if b.get('url'):v='<a rel="noopener noreferrer" href="'+h(b['url'])+'">'+v+'</a>'
 if role in ['endnote','footnote','appendix-endnote'] or u=='notes' and b.get('reusedBlockId'):
  c='credit'
  if role=='endnote' or b.get('reusedBlockId'):
   v=re.sub(r'^([^：]{1,95})：',r'<em>\1</em>：',v)
  if b.get('reusedBlockId'):
   z=b['reusedBlockId'];v+=' <span class="source">'+anchor(z.rsplit('-',1)[0],z,'↩ 随篇注释')+'</span>'
 if sty=='chapterHeadA' or role=='heading' or k=='appendix-a-073' or k in ['table-of-contents-014','table-of-contents-071']:tag='h2'
 if sty in ('chapterNumber','partNumber') and u.startswith(('chapter-','part-')):c='kicker';tag='p';v=h(label(u))
 elif i==2 and u.startswith(('chapter-','part-')) or i==1 and role=='heading':tag='h1'
 if sty in ['extractTextNoIndent','extractVerse','extractText','extractVerseIndent']:c='extract'
 if sty in ['listItem','listItem1'] and role!='endnote':c='item';v='•　'+v
 if sty in ('paraCenter','paraCenter2','parCenter','chapterSubtitle','dedicationText'):c='center'
 if sty in ('caption','bibliographyEntry','indexEntry'):c=sty
 if k in ['front-matter-001','front-matter-002']:c='titlepage'
 if k=='chapter-5-021':v='<strong>'+v+'</strong>'
 fig=figure(b)
 if fig:tag='div';v=fig;c='visual'
 if u=='index' and i>=3:
  v=re.sub(r'((?:另见|参见)“)([^”]+)(”)',lambda m:m[1]+(anchor('index',terms[m[2]],m[2]) if m[2] in terms else m[2])+m[3],v)
 if k=='front-matter-001':extra+='<aside class="editorial">中文版阅读说明　原书照片以文字说明代替，示意图按中文译文与实验条件绘制，表格按数据重排。图像实验与原版的视觉效果可能有差异。译注单独标出，原注可在篇末或集中尾注中查阅。</aside>'
 return f'<{tag} id="{k}" class="{c}">{v}</{tag}>'+extra
terms={re.split('[（；]',b['zh'])[0]:b['id'] for b in S['index']['blocks'][2:]}
def write(u,content):(ROOT/(fileid(u)+'.html')).write_text(content,encoding='utf8')
cards=''
for pos,sec in enumerate(D):
 u=sec['id'];fid=fileid(u);kind=sec['kind'];num=u.split('-')[-1] if kind=='chapter' else ('部' if kind=='part_divider' else '·')
 cards+=f'<li><article class="chapter-card" id="{fid}" data-chapter-kind="{kind}" data-chapter-number="{num}"><p class="chapter-number">{label(u)}</p><h3>{anchor(u,"",h(title(u)))}</h3></article></li>'
 body='';seen=set()
 for i,b in enumerate(sec['blocks'],1):
  role=b['role']
  if role in ('endnote','footnote') and role not in seen and u!='notes':
   body+=f'<h2 id="{fid}-{role}">'+('原书尾注' if role=='endnote' else '原书脚注')+'</h2>';seen.add(role)
  body+=block(u,i,b)
 if kind=='part_divider':
  links=[]
  for x in U[pos+1:]:
   if not x.startswith('chapter-'):break
   links.append(anchor(x,'',h(S[x]['name'])))
  body+='<div class="part">'+''.join(links)+'</div>'
 if '<h1 ' not in body:body='<h1>'+h(title(u))+'</h1>'+body
 prev=anchor(U[pos-1],'','← '+label(U[pos-1])) if pos else '<a href="./index.html">目录</a>'
 nxt=anchor(U[pos+1],'',label(U[pos+1])+' →') if pos+1<len(U) else '<a href="./index.html">返回目录</a>'
 write(u,page(sec['name'],'<article class="reader" id="chapter-start"><div class="chapter-body">'+body+'</div><footer>'+prev+'<a href="./index.html">全书目录</a>'+nxt+'</footer></article>'))
(ROOT/'index.html').write_text(page('全书目录','<div class="index-reader"><p class="reading-note">中文阅读版 · 依原书顺序收录。照片以文字说明代替，图表重绘或重排。可从<a href="./introduction.html">导言</a>开始，或直接进入<a href="./chapter-1.html">第 1 章</a>。</p><ol class="chapter-list">'+cards+'</ol></div>'),encoding='utf8')
