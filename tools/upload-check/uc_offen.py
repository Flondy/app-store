import json,sys,html
page,ucj,offj=sys.argv[1:4]
h=open(page,encoding='utf-8').read();E=html.escape
uc={}
for f in ucj.split(','):
    try:
        for a in json.load(open(f))['apps']:
            t=a.get('tracks') or {}
            uc[a['pkg']]={k:(v.get('vc') or 0) for k,v in t.items()}
    except Exception: pass
O=json.load(open(offj,encoding='utf-8'))
rows=[]
for a in O['apps']:
    t=uc.get(a['p'],{}); prod=t.get('production',0); mx=max(t.values()) if t else 0
    if a.get('prod'):
        if prod>=a['vc']: continue
        st='In Produktion übernehmen'
    else:
        if a['vc'] and mx>=a['vc']: continue
        st='Hochladen'
    rows.append(f"<tr><td><b>{E(a['n'])}</b></td><td>{E(a['v'])}{' · vc '+str(a['vc']) if a['vc'] else ''}</td><td>{('Produktion vc '+str(prod) if a.get('prod') else 'Play vc '+str(mx)) if a['p'] in uc else '–'}</td><td><b>{st}</b></td><td>{E(a['x'])}</td></tr>")
sec=f"""<section id="offen"><h2><span class="dot" style="background:#e08a1e"></span>Gebaut, noch nicht fertig in Google Play <span class="cnt">{len(rows)}</span></h2><p style="color:var(--mu);font-size:.85rem;margin:.2rem 0 .6rem">Stand {E(O['stand'])}. Eine Zeile verschwindet von selbst, sobald die Version in Google Play angekommen ist.</p><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr style="text-align:left;color:var(--mu)"><th>App</th><th>Neue Version</th><th>Jetzt</th><th>Was tun</th><th>Hinweis</th></tr></thead><tbody>{''.join(rows)}</tbody></table></div></section>""" if rows else ''
sec=sec.replace('<td>','<td style="padding:6px 8px;border-top:1px solid var(--ln)">').replace('<th>','<th style="padding:6px 8px">')
i=h.find('<div class="sum">'); j=h.find('</div></div>',i)+12
h=h[:j]+sec+h[j:]
open(page,'w',encoding='utf-8').write(h); print('offen',len(rows))
