#!/usr/bin/env bash
# Baja el zip que imprime openverse_workbench.py, lo suma a la librería, une créditos y reindexa.
set -e
L=/home/user/oscar-1-editor/video-editor/public/sfx/openverse; tmp=$(mktemp -d)
curl -sS -o $tmp/l.zip "$1"; python3 -I -c "import zipfile,sys;zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])" $tmp/l.zip $tmp/x
python3 - "$tmp/x" "$L" <<'P'
import json,sys,shutil,os
src,dst=sys.argv[1],sys.argv[2]; new=json.load(open(f"{src}/credits_new.json")); cur=json.load(open(f"{dst}/credits.json"))
have={c["file"] for c in cur}
for c in new:
    f=c["file"]; b,e=f.rsplit(".",1); i=1
    while f in have: i+=1; f=f"{b}x{i}.{e}"
    shutil.copy(f"{src}/{c['file']}",f"{dst}/{f}"); c["file"]=f; have.add(f); cur.append(c)
json.dump(cur,open(f"{dst}/credits.json","w"),indent=1,ensure_ascii=False); print(len(new),"añadidos;",len(cur),"en total")
P
(cd /home/user/tools/real-sfx && /home/user/tools/sfxvenv/bin/python scripts/build_index.py | tail -1)
