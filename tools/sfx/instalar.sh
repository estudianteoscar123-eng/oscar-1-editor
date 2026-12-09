#!/usr/bin/env bash
# Reinstala el kit de diseño de sonido (el contenedor es efímero). Idempotente. ~3 min.
set -e
T=/home/user/tools; L=/home/user/oscar-1-editor/video-editor/public/sfx; mkdir -p $T
# 1) earshot (sonidos generados por código, aprendidos de grabaciones de dominio público)
[ -x $T/sfxvenv/bin/earshot ] || { python3 -m venv $T/sfxvenv; $T/sfxvenv/bin/pip install -q "earshot @ git+https://github.com/Leonxlnx/earshot" librosa; }
# 2) real-sfx (Clipwing, commit fijado): elegir, colocar, nivelar y criticar sonidos reales
if [ ! -d $T/real-sfx ]; then
  tmp=$(mktemp -d); git clone -q https://github.com/Clipwing/skills.git $tmp/c
  (cd $tmp/c && git checkout -q edbefcbc3474869e6cc1e8a7ca583b0efd0dab7e); cp -r $tmp/c/skills/real-sfx $T/real-sfx
fi
cat > $T/real-sfx/config.json <<J
{"libraries":[{"name":"openverse","path":"$L/openverse","tier":"main"},{"name":"earshot","path":"$L/earshot","tier":"extra"}],
 "uisfx":{"path":"vendor/node_modules/uisfx","default_pack":"studio"},"skip_dir_names":[],"index_path":"library_index.json"}
J
(cd $T/real-sfx && $T/sfxvenv/bin/python scripts/setup.py init --uisfx >/dev/null 2>&1 || true; $T/sfxvenv/bin/python scripts/build_index.py | tail -2)
echo "kit de sonido listo"
