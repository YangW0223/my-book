"""Embed the authorized original illustrations and verify them against the source hashes.
For a clean import, provide the original image directory as the first argument.
Otherwise reuse the identical images already embedded in the published chapters.
"""
from pathlib import Path
from html import escape
import sys,json,hashlib,base64
from lxml import html
R=Path(__file__).resolve().parents[1]
IMAGES=json.loads((R/'assets/image-map.json').read_text('utf8'))
assets={}
def prepare():
 src=Path(sys.argv[1]) if len(sys.argv)>1 else None
 if src is None:
  for file in sorted(R.glob('*.html')):
   for el in html.parse(str(file)).xpath('//main//img[@data-original]'):
    assets[el.get('data-original')]=el.get('src').split(',',1)[1]
 for k,item in IMAGES.items():
  f=item['name']
  if src:assets[f]=base64.b64encode((src/f).read_bytes()).decode('ascii')
  if f not in assets or hashlib.sha256(base64.b64decode(assets[f],validate=True)).hexdigest()!=item['sha256']:raise ValueError(f'原始图像缺失或有变动 {f}')
prepare()
def tab(rows,head=True):
 def row(i,r):
  cell='th' if head and not i else 'td'
  return '<tr>'+''.join(f'<{cell}>'+escape(str(x))+f'</{cell}>' for x in r)+'</tr>'
 return '<div class="grid-scroll" tabindex="0"><table>'+''.join(row(i,r) for i,r in enumerate(rows))+'</table></div>'
def original(k,alt,cls=''):
 f=IMAGES[k]['name']
 return '<img class="original '+cls+'" data-original="'+f+'" src="data:image/jpeg;base64,'+assets[f]+'" alt="'+escape(alt)+'">'
def illustrated(b,table=''):
 k=b['id'];s=b['zh']
 if k not in IMAGES:return table
 if k=='chapter-17-051':return original(k,'','divider')
 if k in ('front-matter-001','front-matter-002'):
  return '<figure>'+original(k,'原书封面' if k.endswith('001') else '原书扉页','plate')+'<figcaption>'+escape(s).replace('\n','<br>')+'</figcaption></figure>'
 if k=='about-the-author-002':return '<figure>'+original(k,'丹尼尔·卡尼曼','portrait')+'</figure>'
 if k in ('newsletter-006','table-of-contents-010'):
  return '<a class="signup" href="'+escape(b['url'])+'" rel="noopener noreferrer">'+original(k,'Sign Up','signup-image')+escape(s)+'</a>'
 if table:return table+'<details class="facsimile"><summary>查看原书图表</summary>'+original(k,'英文原表')+'</details>'
 captions={'chapter-4-031':'纵轴为第 1 至 10 周，横轴为每消费一升牛奶支付的金额（英镑）。实心点表示眼睛图片周，空心点表示花朵图片周。','chapter-5-006':'四个输入项为重复体验、清晰呈现、受到启动的观念和愉快心情。它们都指向轻松感。右侧依次为感觉熟悉、感觉真实、感觉愉悦和感觉毫不费力。'}
 alt={'chapter-1-004':'一位深色头发的年轻女子，眉头紧锁，满脸怒容。','chapter-1-055':'两列供判断大小写和左右位置的英文单词。','chapter-1-063':'两条水平线，两端带有方向不同的斜线。','chapter-7-005':'左框中是 A、一个歧义符号和 C，中框是 ANN APPROACHED THE BANK.，右框中是 12、同一个符号和 14。','chapter-8-013':'两座分块方式不同的塔和中间平铺的积木。','chapter-8-017':'方框内六条不同方向和长度的线段。','chapter-9-018':'一幅透视画中从左到右排列的三个人。','chapter-28-005':'黑色背景上的两组眼睛，左图露出的眼白较多。'}
 cap=captions.get(k,'')
 if s.startswith('【') and not s.endswith('】') and k not in alt:cap=s.split('】',1)[1]
 lead='<p>'+escape(s.split('【')[0])+'</p>' if k=='chapter-1-055' else ''
 return lead+'<figure>'+original(k,alt.get(k,cap or '原书插图'))+('<figcaption>'+escape(cap)+'</figcaption>' if cap else '')+'</figure>'
