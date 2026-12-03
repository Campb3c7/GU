#!/bin/sh
# usage: scripts/add-script.sh <new src> <insert before this src prefix>
python3 - "$1" "$2" <<'PY'
import sys,re
new,before=sys.argv[1],sys.argv[2]
s=open('index.html').read()
if 'src="'+new+'?' in s: sys.exit(0)
i=s.index('<script src="'+before)
s=s[:i]+'<script src="'+new+'?v=1"></script>\n  '+s[i:]
open('index.html','w').write(s)
PY
sed -i 's/?v=[0-9]*/?v='$(date +%Y%m%d%H%M)'/g' index.html
