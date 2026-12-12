"""Independent Chinese diagrams and text for the reading edition. No publisher image assets."""
from html import escape
from base64 import b64encode
import re
def tab(rows,head=True):
 def row(i,r):
  cell='th' if head and not i else 'td'
  return '<tr>'+''.join(f'<{cell}>'+escape(str(x))+f'</{cell}>' for x in r)+'</tr>'
 return '<div class="grid-scroll" tabindex="0"><table>'+''.join(row(i,r) for i,r in enumerate(rows))+'</table></div>'
def txt(x,y,s,n=17):
 return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{n}" fill="#173e41" stroke="none">{escape(str(s))}</text>'
def path(d,c='#116b68',w=3,fill='none'):
 return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}"/>'
def svg(body,alt,h=290,width=530):
 src=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {h}" width="{width}" height="{h}" font-family="sans-serif" stroke-linejoin="round">{body}</svg>'
 return '<img class="diagram" alt="'+escape(alt)+'" src="data:image/svg+xml;base64,'+b64encode(src.encode()).decode()+'">'
def graph(k):
 if k=='chapter-1-055':
  words=[['LEFT','left','right','RIGHT','RIGHT','left','LEFT','right'],['upper','lower','LOWER','upper','UPPER','lower','LOWER','upper']]
  return svg(''.join(txt(85+245*j+90*int(i in ([1,4,5,7] if j==0 else [2,5,6,7])),32+34*i,q,20) for j,col in enumerate(words) for i,q in enumerate(col)),'左右位置与大小写判断任务')
 if k=='chapter-1-063':
  return svg(path('M105 72H425 M165 12L105 72L165 132 M365 12L425 72L365 132 M105 218H425 M45 158L105 218L45 278 M485 158L425 218L485 278','#18272c',3),'两条带箭翅的水平线')
 if k=='chapter-4-031':
  s=txt(290,24,'每消费一升牛奶支付的金额（英镑）')+txt(45,52,'周次',14)
  for j in range(8):
   x=112+54*j;s+=path(f'M{x} 60V325','#cbdad6',1)+txt(x,347,format(j/10,'g'),14)
  pts=[(112+x,314-j*27) for j,x in enumerate([368,92,179,67,201,60,112,56,263,140])]
  s+=path('M'+'L'.join(f'{x} {y}' for x,y in pts),'#658684',2)
  for i,(x,y) in enumerate(pts):
   s+=txt(54,y+5,f'{i+1}  '+('花朵' if i%2 else '眼睛'),15)+f'<circle cx="{x}" cy="{y}" r="5" stroke="#116b68" stroke-width="2" fill="{("#fff" if i%2 else "#116b68")}"/>'
  return svg(s,'十周内，眼睛图片周与花朵图片周的捐款变化趋势',367)
 if k=='chapter-5-006':
  s=txt(265,144,'轻松感',23)
  for i,(a,b) in enumerate(zip(['重复体验','清晰呈现','受到启动的观念','愉快心情'],['感觉熟悉','感觉真实','感觉愉悦','感觉毫不费力'])):
   y=48+i*64;d=132+i*5
   s+=txt(75,y,a)+txt(451,y,b)+path(f'M154 {y-5}L219 {d}M307 {d}L372 {y-5}','#60978f',2)+txt(215,d+4,'›',21)+txt(375,y+1,'›',22)
  return svg(s,'四个输入指向轻松感，轻松感引出四种感受')
 if k=='chapter-7-005':
  def mark(x):return path(f'M{x} 29v46m6 -46c31 -3 28 22 0 22c31 -1 31 26 0 24','#173e41',3)
  return svg(txt(35,64,'A',32)+mark(60)+txt(110,64,'C',32)+txt(256,49,'ANN APPROACHED',16)+txt(256,69,'THE BANK.',16)+txt(394,64,12,28)+mark(424)+txt(491,64,14,28)+path('M142 10V95M362 10V95','#99aaa6',1),'字母、句子与数字三组线索',105)
 if k=='chapter-8-013':
  def box(x,y,h):return path(f'M{x} {y}h31v{h}h-31Z','#163a39',1.6,'#d3ebe4')+path(f'M{x} {y}l11 -9h31l-11 9Z M{x+31} {y}l11 -9v{h}l-11 9Z','#163a39',1.6,'#93bfb4')
  return svg(''.join(box(55,24+22*i,22) for i in range(11))+''.join(box(436,y,h) for y,h in [(24,88),(112,66),(178,88)])+''.join(box(227+31*j+11*(3-i),217+9*i,22) for i in range(4) for j in range(2 if i==0 else 3)),'两座塔和一组平铺的积木')
 if k=='chapter-8-017':
  return svg(path('M9 9H291V291H9Z','#325252',2)+path('M56 30L115 130M24 136L121 164M22 248L91 217M167 78L131 255M206 107V163M187 259L267 158','#183337',4),'请估计方框中六条线段的平均长度',300,300)
 if k=='chapter-9-018':
  s=''.join(path(f'M8 {y}L525 180','#829d9c',1.8) for y in [5,44,105,256,315,380,453,508])
  for x in [10,78,144,202,251,296,337,371,398,421,443,463,480]:
   s+=path(f'M{x} {315-135*x/525:.1f}L{x+12} {453-273*(x+12)/525:.1f}','#799596',1.6)
  for x,y in [(95,340),(236,288),(373,237)]:
   s+=f'<g transform="translate({x} {y})" fill="#143436" stroke-linecap="round"><circle cy="-143" r="15"/>'+path('M0 -114V-67','#143436',41)+path('M-36 -70L-19 -115H19L36 -70M-13 -66L-19 -2M13 -66L19 -2','#143436',14)+'</g>'
  return svg(s,'走廊中从左向右排列的三个人形',420)
 if k in ['chapter-26-032','appendix-b-011']:
  return svg(path('M15 125H516 M265 5V267','#6f8480',1.5)+path('M29 267Q221 250 265 125Q302 39 502 23')+txt(127,113,'损失')+txt(413,149,'收益')+txt(207,25,'心理价值')+txt(286,147,'0'),'损益与主观价值的关系')
 if k=='chapter-27-004':
  s=path('M54 31V248H510','#788f8b',2)+txt(120,20,'收入（美元／年）')+txt(335,279,'闲暇时间（天／年）')
  s+=path('M76 58 Q90 217 427 238 M119 42Q162 192 483 218 M192 31Q288 152 501 177')
  for x,y,l in [(162,194,'1'),(180,126,'A'),(376,203,'B')]:s+=f'<circle cx="{x}" cy="{y}" r="15" fill="#fff" stroke="#116b68"/>'+txt(x,y+6,l)
  return svg(s,'收入与闲暇时间之间的权衡')
 if k=='chapter-34-015':
  s=txt(265,43,'收到 50 英镑',22)+path('M265 62L129 122M265 62L401 122')+txt(129,156,'保留 20 英镑')+txt(401,156,'损失 30 英镑')
  for x in (129,401):s+=f'<circle cx="{x}" cy="220" r="39" fill="#1d3c3b"/>'+path(f'M{x} 220l-37 -12a39 39 0 0 0 60 44Z','#fff',1,'#d2eae0')
  return svg(s,'收益框架与损失框架')
 if k=='chapter-35-013':
  s=txt(260,20,'疼痛强度（0 至 10）')+txt(265,277,'时间（分钟）')
  for j,coords in enumerate([[(0,0),(1,2),(3,7),(4,2),(5,3),(7,8),(8,7)],[(0,0),(1,1),(2,1),(3,4),(4,2),(6,5),(8,6),(9,4),(10,2),(11,7),(12,8),(13,4),(14,0),(15,6),(16,0),(17,0),(18,3),(20,5),(21,1),(22,0),(23,3),(24,1)]]):
   x=38+j*260
   s+=txt(x+100,50,'患者 '+('B' if j else 'A'))+path(f'M{x} 61V221h209','#78938f',1.5)+path('M'+'L'.join(f'{x+i*8} {221-y*16}' for i,y in coords)+f'L{x+coords[-1][0]*8} 221Z','#136562',2,'#c5e3dc')
   for i in [0,8,16,24]:s+=txt(x+i*8,245,i,14)
   for i in [0,5,10]:s+=txt(x-16,226-i*16,i,14)
  return svg(s,'两位患者的疼痛强度随时间变化的趋势')
 if k=='chapter-38-004':
  s=txt(265,24,'婚姻与生活满意度')+txt(261,282,'年')
  for i in range(6):s+=txt(28,232-36*i,format(i/5,'g'),14)+path(f'M48 {227-i*36}h458','#bdcfcb',1)
  s+=path('M'+'L'.join(f'{66+47*i} {y}' for i,y in enumerate([174,176,171,142,116,144,167,155,163,195])))
  for i in range(10):s+=txt(66+47*i,250,i-4 if i<9 else '5+',15)
  return svg(s,'结婚前后生活满意度先上升后回落的趋势')
 if k=='appendix-b-048':
  return svg(path('M85 24V245H447 M85 245L447 24','#72908c',1.5)+path('M85 229 Q205 216 447 45')+txt(60,248,0)+txt(60,30,1)+txt(449,263,1)+txt(241,277,'标示概率 p')+txt(185,28,'决策权重 π(p)'),'决策权重与标示概率')
 return ''
