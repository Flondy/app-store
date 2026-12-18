import json,os,sys,io,zipfile
from google.oauth2 import service_account
from google.auth.transport.requests import AuthorizedSession
KEY=os.environ.get('PLAY_KEY','/root/.flondy/play-dienstkonto.json')
B='pubsite_prod_rev_08002042438870181830'
OUT=sys.argv[1] if len(sys.argv)>1 else '/root/play/stats'
os.makedirs(OUT,exist_ok=True)
s=AuthorizedSession(service_account.Credentials.from_service_account_file(KEY,scopes=['https://www.googleapis.com/auth/devstorage.read_only']))
def ls(prefix):
    tok=None;res=[]
    while True:
        p={'prefix':prefix,'maxResults':1000,'fields':'items(name,size,updated),nextPageToken'}
        if tok:p['pageToken']=tok
        j=s.get(f'https://storage.googleapis.com/storage/v1/b/{B}/o',params=p).json()
        res+=j.get('items',[]);tok=j.get('nextPageToken')
        if not tok:return res
want=[]
for it in ls('stats/installs/'):
    n=it['name']
    if n.endswith('_overview.csv') and ('_2025' in n or '_2026' in n): want.append(it)
for it in ls('sales/')+ls('earnings/'): want.append(it)
for it in ls('stats/store_performance/'):
    if it['name'].endswith('_country.csv') and ('_2025' in it['name'] or '_2026' in it['name']): want.append(it)
n=0
den=set()
for it in want:
    dst=os.path.join(OUT,it['name'].replace('/','__'))
    if os.path.exists(dst) and os.path.getsize(dst)==int(it['size']): continue
    r=s.get(f"https://storage.googleapis.com/storage/v1/b/{B}/o/{it['name'].replace('/','%2F')}",params={'alt':'media'})
    if r.status_code==403: den.add(it['name'].split('/')[0]); continue
    r.raise_for_status(); open(dst,'wb').write(r.content); n+=1
print('Dateien gesamt',len(want),'neu geladen',n,'verweigert:',sorted(den))
json.dump({'denied':sorted(den)},open(os.path.join(OUT,'_status.json'),'w'))
