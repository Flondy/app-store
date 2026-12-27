#!/usr/bin/env python3
"""Baut die Seite „Flondy Upload-Check“ aus stand.json (Microsoft Store + Google Play).
Aufruf: python3 uc_seite.py [ausgabe.html] [uc.json]   uc.json = Live-Daten aus uc.py (freiwillig)
Stand ändern: nur stand.json bearbeiten, danach dieses Skript laufen lassen."""
import json,base64,os,sys,datetime,zoneinfo
H=os.path.dirname(os.path.abspath(__file__)); out=sys.argv[1] if len(sys.argv)>1 else '/tmp/upload-check.html'
d=json.load(open(f'{H}/stand.json',encoding='utf-8'))
uc=sys.argv[2] if len(sys.argv)>2 else '/tmp/uc.json'
if os.path.exists(uc):
    U=json.load(open(uc)); T={a['pkg']:a.get('tracks') or {} for a in U['apps'] if not a.get('err')}
    O={a['p']:a for a in json.load(open(f'{H}/offen.json',encoding='utf-8'))['apps'] if a['p']}
    for a in d['apps']:
        g=a['gp']; t=T.get(g.get('p'))
        if not t: continue
        prod=(t.get('production') or {}); g['vc']=prod.get('vc'); o=O.get(g['p'])
        if o and o['vc'] and prod.get('status')=='completed' and (prod.get('vc') or 0)>=o['vc']: g.update(st='live',live=o['v']); g.pop('pc',None); g.pop('tun',None)
    d['stand']=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Berlin')).strftime('%d.%m.%Y, %H:%M')
I={}
for a in d['apps']+d['zuerst']:
    k=a.get('i')
    if k and k not in I and os.path.exists(f'{H}/icons/{k}.webp'): I[k]='data:image/webp;base64,'+base64.b64encode(open(f'{H}/icons/{k}.webp','rb').read()).decode()
t=open(f'{H}/seite.html',encoding='utf-8').read()
t=t.replace('/*DATEN*/null',json.dumps(d,ensure_ascii=False).replace('</','<\\/')).replace('/*ICONS*/null',json.dumps(I))
open(out,'w',encoding='utf-8').write(t); print(out,len(t),'Zeichen',len(d['apps']),'Apps',len(I),'Icons')
