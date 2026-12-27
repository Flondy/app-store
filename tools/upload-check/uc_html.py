#!/usr/bin/env python3
"""Seit 27.12.2026 baut uc_seite.py die ganze Seite (Microsoft Store + Google Play) aus stand.json.
Dieser Name bleibt fuer die taegliche Aufgabe erhalten und schreibt /tmp/upload-check.html."""
import os,subprocess,sys
subprocess.check_call([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'uc_seite.py'),'/tmp/upload-check.html','/tmp/uc.json'])
