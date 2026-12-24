#!/bin/bash
# Deja listo el detector de atención (UNISAL, Apache-2.0). Necesita torch + numpy + pillow en el python que se use.
set -e
D=/home/user/tools/atencion; [ -f $D/weights_best.pth ] && { echo ya; exit 0; }
T=$(mktemp -d); git clone -q --depth 1 https://github.com/rdroste/unisal $T/u
mkdir -p $D/unisal/models; cp $T/u/unisal/model.py $T/u/unisal/utils.py $D/unisal/; cp $T/u/unisal/models/*.py $D/unisal/models/
cp $T/u/LICENSE $T/u/training_runs/pretrained_unisal/weights_best.pth $D/; echo > $D/unisal/__init__.py; rm -rf $T; echo listo
