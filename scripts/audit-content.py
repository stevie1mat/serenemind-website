"""Audit rendered content, not source templates. Similarity is a diagnostic, not a ranking score."""
import os,re,json,math
from pathlib import Path
from html.parser import HTMLParser
from collections import Counter,defaultdict

root=Path(os.environ.get('SEO_EXPORT_DIR','.next-seo'))
class Content(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True);self.stack=[];self.parts=[];self.in_main=False;self.blocks=[];self.block=None
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);parent=self.stack[-1][1] if self.stack else False
  skip=parent or tag in ('script','style','nav','header','footer','details') or 'content-sources' in a.get('class','')
  self.stack.append((tag,skip))
  if tag=='main':self.in_main=True
 def handle_endtag(self,tag):
  if tag=='main':self.in_main=False
  for i in range(len(self.stack)-1,-1,-1):
   if self.stack[i][0]==tag:self.stack=self.stack[:i];break
 def handle_data(self,data):
  if self.in_main and self.stack and not self.stack[-1][1] and data.strip():self.parts.append(data.strip())
 def handle_startendtag(self,tag,attrs):pass

def tokens(s):return re.findall(r"[a-z]+(?:'[a-z]+)?",s.lower())
def shingles(words,n=5):return [' '.join(words[i:i+n]) for i in range(max(0,len(words)-n+1))]
all_rows=[];groups=defaultdict(list);issues=[]
for file in root.rglob('*.html'):
 rel=str(file.relative_to(root))
 if rel.startswith(('_','404')) or '/_' in rel:continue
 html=file.read_text();public=not re.search(r'<meta name="robots" content="[^"]*noindex',html)
 if not public:continue
 p=Content();p.feed(html);text=' '.join(p.parts);words=tokens(text)
 kind='guide' if rel.startswith('articles/') else 'worksheet' if rel.startswith('worksheets/') else 'other'
 row={'path':'/'+rel.removesuffix('.html'),'kind':kind,'words':len(words)}
 title=re.search(r'<title>(.*?)</title>',html);row['title']=title.group(1) if title else None
 all_rows.append(row)
 if kind in ('guide','worksheet') :
  row['_shingles']=shingles(words);row['_set']=set(row['_shingles']);groups[kind].append(row)
for kind,rows in groups.items():
 df=Counter(s for r in rows for s in r['_set'])
 for row in rows:
  ss=row['_shingles'];ratio=sum(df[s]>=max(20,len(rows)//10) for s in ss)/max(1,len(ss));row['widelyRepeatedFiveGramPercent']=round(100*ratio,1)
  if ratio>.40:issues.append(f"{row['path']}: {ratio:.0%} widely repeated five-grams")
  nearest=max(((len(row['_set']&other['_set'])/max(1,len(row['_set']|other['_set'])),other['path']) for other in rows if other is not row),default=(0,None))
  row['nearestPage']=nearest[1];row['nearestFiveGramJaccard']=round(nearest[0],3)
  if nearest[0]>.55:issues.append(f"{row['path']}: near-duplicate of {nearest[1]}")
  if row['words']<90:issues.append(f"{row['path']}: unusually little rendered content; review required")
 for row in rows:
  del row['_shingles'];del row['_set']
report={'scope':'Rendered public HTML; expanded guides and worksheets compared separately. Counts are diagnostics, not Google ranking factors.','publicPages':len(all_rows),'expandedGuidesAudited':len(groups['guide']),'worksheetsAudited':len(groups['worksheet']),'issues':issues,'maxRepeatedFiveGramPercent':max((r.get('widelyRepeatedFiveGramPercent',0) for r in all_rows),default=0),'maxPairJaccard':max((r.get('nearestFiveGramJaccard',0) for r in all_rows),default=0),'pages':all_rows}
output=Path(os.environ.get('CONTENT_AUDIT_OUTPUT','docs/seo/content-quality-audit.json'));output.parent.mkdir(parents=True,exist_ok=True);output.write_text(json.dumps(report,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!='pages'},indent=2))
if not groups['guide'] or not groups['worksheet']:print('Expanded-page markers absent; baseline only.')
raise SystemExit(bool(issues))
