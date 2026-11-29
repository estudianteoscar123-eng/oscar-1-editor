"""Voz larga por partes: clona cada bloque (más estable y rápido), une, aprieta pausas y transcribe.
Uso (python del venv VoiceStudio): largo.py salida_base "bloque 1" "bloque 2" ...
"""
import sys, subprocess, json, os
out, parts = sys.argv[1], sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__))
py = sys.executable
files = []
for i, txt in enumerate(parts):
    b = f'{out}_p{i}'
    subprocess.run([py, f'{here}/clonar.py', txt, b, '2'], check=True)
    files.append(b + '.wav')
lst = out + '_list.txt'
open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '48000', out + '.wav'], check=True)
open(out + '.json', 'w').write(json.dumps({'text': ' '.join(parts), 'chunks': [{'text': 'x', 'timestamp': [0, 0.1]}]}))
subprocess.run(['python3', f'{here}/apretar.py', out + '.wav', out + '.json', '0.22'], check=True)
from faster_whisper import WhisperModel
import soundfile as sf
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', out + '.wav', '-ac', '1', '-ar', '16000', out + '.16k.wav'], check=True)
a, _ = sf.read(out + '.16k.wav', dtype='float32')
asr = WhisperModel('/tmp/claude-0/asrmodel/small', device='cpu', compute_type='int8')
segs, _ = asr.transcribe(a, language='es', word_timestamps=True, vad_filter=False)
ch = [{'text': w.word, 'timestamp': [round(w.start, 2), round(w.end, 2)]} for s in segs for w in s.words]
json.dump({'text': ' '.join(parts), 'chunks': ch}, open(out + '.json', 'w'), ensure_ascii=False)
for f in os.listdir(os.path.dirname(out)):
    p = os.path.join(os.path.dirname(out), f)
    if '_p' in f or f.endswith('.16k.wav') or f.endswith('_list.txt') or '_raw' in f: os.remove(p)
print('LISTO', out, round(ch[-1]['timestamp'][1], 2), 's')
