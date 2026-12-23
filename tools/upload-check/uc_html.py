import json,html,datetime,zoneinfo
d=json.load(open('/tmp/uc.json'))
now=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Berlin')).strftime('%d.%m.%Y, %H:%M')
E=html.escape
def cls(a):
    t=a['tracks'];p=t.get('production');i=t.get('internal')
    if a['err']: return 'err','Keine Berechtigung / Fehler',a['err']
    if not p: return 'test','Nur im internen Test','Noch nicht in Produktion – nach dem Test in Produktion übernehmen.'
    if p['status']!='completed': return 'todo','Produktion nicht fertig',f"Produktion steht auf „{p['status']}“ – in der Play Console prüfen und freigeben."
    if i and i['vc']>p['vc']: return 'wait','Intern neuer als Produktion',f"Intern {i['name']} (vc {i['vc']}) ist neuer als Produktion (vc {p['vc']}) – in Produktion übernehmen, wenn getestet."
    return 'ok','Alles aktuell',''
rows={'todo':[],'wait':[],'test':[],'err':[],'ok':[]}
for a in sorted(d['apps'],key=lambda a:a['name'].lower()):
    k,lab,do=cls(a); rows[k].append((a,lab,do))
T={'todo':('Zu tun','#d4452f'),'wait':('Warten / übernehmen','#b7790b'),'test':('Nur Test','#6a5bd1'),'err':('Fehler','#d4452f'),'ok':('Aktuell','#21875a')}
def v(t): return f"{E(t['name'])}<br><span class='vc'>vc {t['vc']} · {t['status']}</span>" if t else '–'
sec=''
for k in ['todo','wait','test','err','ok']:
    if not rows[k]: continue
    n,c=T[k]
    items=''.join(f"""<div class="row"><div class="nm"><b>{E(a['name'])}</b><small>{E(a['pkg'])}</small></div><div class="vs"><div><label>Produktion</label>{v(a['tracks'].get('production'))}</div><div><label>Interner Test</label>{v(a['tracks'].get('internal'))}</div></div><div class="bt-row"><a class="bt" href="https://play.google.com/store/apps/details?id={E(a['pkg'])}" target="_blank" rel="noopener">Store-Seite ↗</a><a class="bt" href="https://play.google.com/console/u/0/developers/6892475632884505831/app-list" target="_blank" rel="noopener">Play Console ↗</a></div>{f'<div class="do {k}">{E(do)}</div>' if do else ''}</div>""" for a,lab,do in rows[k])
    sec+=f'<section><h2><span class="dot" style="background:{c}"></span>{n} <span class="cnt">{len(rows[k])}</span></h2><div class="list">{items}</div></section>'
cnt={k:len(rows[k]) for k in rows}
page=f'''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Flondy Upload-Check</title>
<meta name="claude:search" content="Upload-Check aller Flondy-Apps bei Google Play: Produktion und interner Test je App, sortiert nach zu tun, warten und aktuell, mit Store- und Play-Console-Knöpfen. Wird täglich automatisch aktualisiert.">
<style>:root{{color-scheme:light dark;--bg:light-dark(#f3f5f8,#0f141b);--sf:light-dark(#fff,#171e28);--fg:light-dark(#17202b,#e7edf5);--mu:light-dark(#5d6b7c,#93a1b3);--ln:light-dark(#dbe1e9,#283342);--ac:light-dark(#2f6fe4,#7aa6ff)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}}
.wrap{{max-width:none;margin:0;padding:26px clamp(16px,2vw,32px) 56px;display:flex;flex-direction:column;gap:22px}}h1{{margin:0;font-size:2rem}}.stand{{color:var(--mu);font-size:.85rem}}
.sum{{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}}.sum div{{background:var(--sf);border:1px solid var(--ln);border-radius:12px;padding:12px}}.sum b{{display:block;font-size:1.6rem}}.sum span{{font-size:.8rem;color:var(--mu)}}
h2{{display:flex;align-items:center;gap:10px;font-size:1.15rem;margin:0 0 8px}}.dot{{width:10px;height:10px;border-radius:50%}}.cnt{{color:var(--mu);font-weight:400}}
.list{{background:var(--sf);border:1px solid var(--ln);border-radius:12px;overflow:hidden}}.row{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:8px 16px;padding:13px 15px;border-top:1px solid var(--ln)}}.row:first-child{{border-top:0}}
.nm small{{display:block;color:var(--mu);font-size:.72rem;overflow-wrap:anywhere}}.vs{{display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:.85rem}}.vs label{{display:block;font-size:.66rem;text-transform:uppercase;letter-spacing:.05em;color:var(--mu)}}.vc{{color:var(--mu);font-size:.75rem}}
.bt-row{{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}}.bt{{display:inline-block;border:1px solid var(--ln);border-radius:9px;padding:6px 10px;font-size:.8rem;color:var(--fg);text-decoration:none;background:var(--bg)}}.bt:hover{{border-color:var(--ac)}}
.do{{grid-column:1/-1;font-size:.88rem;padding:8px 10px;border-radius:8px;border-left:3px solid #d4452f;background:color-mix(in srgb,#d4452f 12%,transparent)}}.do.wait{{border-color:#b7790b;background:color-mix(in srgb,#b7790b 14%,transparent)}}.do.test{{border-color:#6a5bd1;background:color-mix(in srgb,#6a5bd1 14%,transparent)}}
@media(max-width:620px){{.row{{grid-template-columns:1fr}}}}.note{{color:var(--mu);font-size:.85rem;border-top:1px solid var(--ln);padding-top:14px}}
</style></head><body><div class="wrap">
<header><h1>Flondy Upload-Check</h1><div class="stand">Stand {now} · direkt aus der Google Play Console · wird täglich automatisch aktualisiert</div></header>
<div class="sum"><div><b style="color:#d4452f">{cnt['todo']+cnt['err']}</b><span>zu tun</span></div><div><b style="color:#b7790b">{cnt['wait']}</b><span>intern neuer</span></div><div><b style="color:#6a5bd1">{cnt['test']}</b><span>nur Test</span></div><div><b style="color:#21875a">{cnt['ok']}</b><span>aktuell</span></div></div>
{sec}
<div class="note">So liest du die Seite: „Produktion“ ist, was Nutzer bei Google Play bekommen, „Interner Test“ die Testversion. Ist intern neuer, wartet eine getestete Version auf die Freigabe in Produktion. vc = versionCode. Microsoft-Store-Stände kommen dazu, sobald der Abgleich mit dem Partner Center eingerichtet ist.</div>
</div></body></html>'''
open('/tmp/upload-check.html','w',encoding='utf-8').write(page); print(cnt)
