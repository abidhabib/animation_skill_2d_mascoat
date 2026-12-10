#!/usr/bin/env bash
# usage (from the Brain City folder, server on :8771 serving it): tools/zaudit.sh clip07 clipworld5.js clip07.js [step]
# Prints every pair of overlapping flat faces at the same plane (z-fighting = flicker). Must print "pairs":0 before a render.
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --enable-gpu --ignore-gpu-blocklist --use-angle=d3d11 --disk-cache-size=1 --virtual-time-budget=${BUDGET:-180000} --user-data-dir="$TEMP/hfaudit" --dump-dom "http://127.0.0.1:${PORT:-8771}/tools/zaudit.html?clip=$1&world=$2&shot=$3&step=${4:-0.5}" 2>/dev/null | grep -o 'ZAUDIT [{E].*' | head -1 | sed 's/<\/pre>.*//' | python -c "
import sys, json, html
s = html.unescape(sys.stdin.read().strip())
if not s.startswith('ZAUDIT {'): print(s[:3000]); sys.exit(1)
d = json.loads(s[7:]); print(d['clip'], 'z-fight pairs:', d['pairs'])
for p in d['list'][:40]: print(f\"  t={p['t']:5} {p['face']} at {p['at']} area {p['area']} gap {p['gap']}\n     {p['a']}\n     {p['b']}\")
"
