import csv,glob,json,os,io,sys,datetime,collections
D=sys.argv[1] if len(sys.argv)>1 else '/root/play/stats'
OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/stats.json'
here=os.path.dirname(os.path.abspath(__file__))
names={p:n for n,p in json.load(open(os.path.join(here,'pkgs_all.json')))}
names.update({'dev.flondy.werbestudio.mobile':'Werbe-Studio','dev.flondy.app':'Flondy App','dev.flondy.lingo.pro':'Lingo Pro','dev.flondy.SW':'Sound Wave'})
def rd(f):
    b=open(f,'rb').read()
    t=b.decode('utf-16') if b[:2] in (b'\xff\xfe',b'\xfe\xff') else b.decode('utf-8-sig')
    return list(csv.DictReader(io.StringIO(t)))
acq=collections.defaultdict(lambda:collections.Counter()); act=collections.defaultdict(dict); uni=collections.defaultdict(lambda:collections.Counter())
for f in glob.glob(os.path.join(D,'*installs*_overview.csv')):
    for r in rd(f):
        p=r['Package name'];d=r['Date']
        acq[p][d]+=int(r.get('Daily Device Installs') or 0); uni[p][d]+=int(r.get('Daily Device Uninstalls') or 0)
        act[p][d]=int(r.get('Active Device Installs') or 0)
vis=collections.defaultdict(lambda:collections.Counter()); sacq=collections.defaultdict(lambda:collections.Counter())
for f in glob.glob(os.path.join(D,'*store_performance*_country.csv')):
    for r in rd(f):
        p=r['Package name'];d=r['Date']
        sacq[p][d]+=int(float(r.get('Store listing acquisitions') or 0)); vis[p][d]+=int(float(r.get('Store listing visitors') or 0))
days=sorted({d for p in acq for d in acq[p]})
last=days[-1]; L=datetime.date.fromisoformat(last)
rng=[(L-datetime.timedelta(days=i)).isoformat() for i in range(179,-1,-1)]
pk=sorted(set(acq)|set(vis))
apps=[]
for p in pk:
    a=[acq[p].get(d,0) for d in rng]; v=[vis[p].get(d,0) for d in rng]; s=[sacq[p].get(d,0) for d in rng]; u=[uni[p].get(d,0) for d in rng]
    ac=[act[p].get(d) for d in rng]
    lastact=next((x for x in reversed(ac) if x is not None),0)
    apps.append({'p':p,'n':names.get(p,p.replace('dev.flondy.','')),'a':a,'u':u,'v':v,'s':s,'act':lastact,'act30':next((x for x in reversed(ac[:-30]) if x is not None),0),'all':sum(acq[p].values())})
st=json.load(open(os.path.join(D,'_status.json'))) if os.path.exists(os.path.join(D,'_status.json')) else {}
S={'stand':datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1))).strftime('%d.%m.%Y, %H:%M'),'last':last,'days':rng,'apps':apps,
   'revenue':None,'revenueNote':'Umsatz fehlt: Dem Dienstkonto fehlt in der Play Console die Berechtigung „Finanzdaten ansehen“.' if 'sales' in st.get('denied',[]) else 'Noch keine Umsatzberichte.'}
json.dump(S,open(OUT,'w'),separators=(',',':'),ensure_ascii=False)
print(OUT,os.path.getsize(OUT),'Bytes; letzter Tag',last,'; Apps',len(apps),'; Akq. 30T',sum(sum(x['a'][-30:]) for x in apps),'; aktiv',sum(x['act'] for x in apps))
