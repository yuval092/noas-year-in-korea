# Finds writing that breaks the common style. python3 scripts/style.py [region ...]
import json,glob,re,sys,collections
S=collections.defaultdict(list);G=collections.Counter();ph=collections.Counter();n=0;start=collections.Counter()
F=[f'src/data/regions/{x}.json' for x in sys.argv[1:]] or sorted(glob.glob('src/data/regions/*.json'))
sent=collections.defaultdict(list)
for f in F:
    d=json.load(open(f));r=d['id']
    for p in d['places']:
        n+=1;i=f"{r}/{p['id']}";T=[p['summary'],*p['body'],p['tip'],p['fitWhy'],p['story'],p['best'],p['crowd'],p.get('skip',''),p.get('shot',''),*[x['x'] for x in p['do']]]
        he=p['name']['he'].split(',')[0]
        if p['summary'].startswith(he[:8]):S['summary starts with the name'].append(i)
        if p['fitWhy'].startswith('מתאי'):S['fitWhy starts with מתאים'].append(i)
        t=' '.join(T)
        for k,rx in {'fetched/uncertain talk':r'לא אומת|לא מצאתי|לפי מקור|לא הצלחנו|לא ידוע לנו|אין מידע|לא מצאנו|לפי ויקיפדיה|נכון לבלוג','budget or alone':r'תקציב שלך|תקציב מוגבל|מי שחוסכת|הכסף שלך|לבד בלילה','stiff':r'מהווה|על מנת|הינו|הינה|במידה ו|בכדי ל|מומלץ בחום|חוויה|מרהיב|ציורי|פסטורלי|ייחודי|אותנטי','slogan end':r'(שווה כל רגע|לא תתחרטי|תודי לי|פשוט קסם)','english left':r'(?<![A-Za-z])(the|and|with|market|temple|museum) ','dash':r' [–—] ','she/he':r'(?<![א-ת])(תוכל|תרצה|תגיע|קח|לך לשם|כדאי לך להזמין)(?![א-תי])','too many !':r'!'}.items():
            m=re.findall(r'.{0,28}(?:'+rx+r').{0,20}',t)
            for x in re.finditer(rx,t):S[k].append(i+' … '+t[max(0,x.start()-30):x.end()+22].replace('\n',' '))
        for x in re.split(r'(?<=[.!?])\s+',t):
            x=x.strip()
            if len(x)>38:sent[x].append(i)
        for b in T:
            w=b.split()
            if len(w)>3:start[' '.join(w[:2])]+=1
        for g in zip(*[t.split()[k:] for k in range(4)]):ph[' '.join(g)]+=1
print(n,'places')
for k,v in S.items():print(f'--- {k}: {len(v)}');[print('   ',x) for x in v[:9]]
rep=[(s,v) for s,v in sent.items() if len(set(v))>1];print('--- same sentence in two places:',len(rep));[print('   ',s[:90],v[:3]) for s,v in rep[:14]]
print('--- common openings',start.most_common(30));print('--- common 4-word phrases',ph.most_common(40))
