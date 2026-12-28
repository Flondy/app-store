#!/usr/bin/env python3
"""Baut flondy-views.js aus views.src.js, views.css und kanal.json. Aufruf: python3 tools/views/build.py"""
import json, re, os
H = os.path.dirname(os.path.abspath(__file__))
r = lambda f: open(os.path.join(H, f), encoding='utf-8').read()
css = re.sub(r'/\*.*?\*/', '', r('views.css'), flags=re.S)
css = re.sub(r'\s*\n\s*', '', css)
k = json.dumps(json.loads(r('kanal.json')), separators=(',', ':'))
s = r('views.src.js').replace("/*CSS*/''/*ENDE*/", json.dumps(css, ensure_ascii=False)).replace('/*KANAL*/{}/*ENDE*/', k)
assert '/*CSS*/' not in s and '/*KANAL*/' not in s
s = '/* Erzeugt aus tools/views (views.src.js, views.css, kanal.json) mit build.py. Nicht von Hand ändern. */\n' + s
open(os.path.join(H, '..', '..', 'flondy-views.js'), 'w', encoding='utf-8').write(s)
print('flondy-views.js', len(s) // 1024, 'KB')
