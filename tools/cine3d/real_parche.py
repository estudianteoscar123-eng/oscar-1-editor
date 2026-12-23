# rehace solo algunas tomas de un video ya unido. uso: CLAVES=... real_parche.py NOMBRE voz.json salida.mp4 19,20,21
import sys, os, subprocess, multiprocessing as mp
if __name__ == '__main__':
    import real_video as R, corto as C; nom, js, sal, ks = sys.argv[1:5]; c = R.carga(nom, js); d = f'{C.TMP}/{nom}'; T = [round(q[0]*R.FPS) for q in c.T]+[c.n]; T[0] = 0; J = [(nom, js, d, T[i], T[i+1], f'{d}/r{i:02d}.mp4') for i in map(int, ks.split(','))]
    with mp.get_context('spawn').Pool(4) as P: P.map(R._par, J, chunksize=1)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', d+'/l.txt', '-itsoffset', '0.0667', '-i', d+'/audio.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', sal], check=True)
