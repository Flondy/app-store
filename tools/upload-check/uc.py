import json,sys,datetime
from google.oauth2 import service_account
from googleapiclient.discovery import build
c=service_account.Credentials.from_service_account_file('/root/.flondy/play-dienstkonto.json',scopes=['https://www.googleapis.com/auth/androidpublisher'])
s=build('androidpublisher','v3',credentials=c,cache_discovery=False)
P=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__),'pkgs_all.json')))
extra=[["Werbe-Studio","dev.flondy.werbestudio.mobile"]]
out=[]
for name,pkg in P+extra:
    r=dict(name=name,pkg=pkg,tracks={},err=None)
    try:
        e=s.edits().insert(packageName=pkg,body={}).execute()['id']
        for t in s.edits().tracks().list(packageName=pkg,editId=e).execute().get('tracks',[]):
            rel=[x for x in t.get('releases',[]) if x.get('status') in ('completed','inProgress','halted','draft')]
            if rel:
                x=sorted(rel,key=lambda x:max(map(int,x.get('versionCodes',['0']))))[-1]
                r['tracks'][t['track']]=dict(name=x.get('name',''),vc=max(map(int,x.get('versionCodes',['0']))),status=x['status'])
        s.edits().delete(packageName=pkg,editId=e).execute()
    except Exception as ex: r['err']=str(ex)[:120]
    out.append(r); print(name,{k:(v['name'],v['vc'],v['status']) for k,v in r['tracks'].items()},r['err'] or '',flush=True)
json.dump(dict(at=datetime.datetime.now().isoformat(),apps=out),open('/tmp/uc.json','w'),ensure_ascii=False,indent=1)
