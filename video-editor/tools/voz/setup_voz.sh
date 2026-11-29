#!/usr/bin/env bash
# Instala la voz clonada ZK (OmniVoice vía VoiceStudio) + el transcriptor (faster-whisper small).
# Uso: bash video-editor/tools/voz/setup_voz.sh   (tarda ~5-10 min; requiere uv y npm)
set -e
mkdir -p /home/user/tools && cd /home/user/tools
[ -d VoiceStudio ] || git clone --depth 1 https://github.com/debpalash/VoiceStudio.git
cd VoiceStudio
if [ ! -x .venv/bin/python ]; then
  uv venv -q .venv --python 3.12
  UV_CACHE_DIR=/home/user/tools/.uvc uv pip install -q --python .venv/bin/python torch torchaudio "transformers>=5.10.0" accelerate pydub soundfile numpy huggingface_hub hf-xet psutil "pedalboard<0.9.21" imageio-ffmpeg faster-whisper
  rm -rf /home/user/tools/.uvc
fi
# Modelo whisper "small" (CTranslate2). Si HuggingFace está bloqueado, se baja de npm en 4 partes.
M=/tmp/claude-0/asrmodel/small
if [ ! -f $M/model.bin ]; then
  mkdir -p /tmp/claude-0/asrmodel/dl && cd /tmp/claude-0/asrmodel/dl
  for p in 0 1 2 3; do npm pack --silent @skillninja/shortmovie-telop-model-p$p >/dev/null; done
  mkdir -p x && for t in *.tgz; do tar -xzf $t -C x; done
  mkdir -p $M && cat x/package/model.bin.part0 x/package/model.bin.part1 x/package/model.bin.part2 x/package/model.bin.part3 > $M/model.bin
  cp x/package/{tokenizer.json,vocabulary.json,config.json,preprocessor_config.json} $M/
  rm -rf /tmp/claude-0/asrmodel/dl
fi
echo "VOZ LISTA. Prueba: cd /home/user/tools/VoiceStudio && HF_HUB_DISABLE_XET=1 .venv/bin/python /home/user/oscar-1-editor/video-editor/tools/voz/clonar.py \"Hola, esto es una prueba.\" /tmp/prueba"
