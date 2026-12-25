# semaforo.py <salto %> <compartidos % del alcance>  -> qué pasó con los videos parecidos de SL (1.660 propios, 25 dic. 2026)
# salto = % que se va antes de 3 s (reels_skip_rate). Actualizar datos: ver zk/SL_DATOS_25dic.md
import json,sys,statistics as st
R=json.load(open(__file__.rsplit('/tools/',1)[0]+'/zk/datos/sl_1660_25dic.json')); s,c=float(sys.argv[1]),float(sys.argv[2])
q=[r for r in R if r[2] and r[3] and r[4] and abs(r[4]-s)<=4 and abs(100*(r[6] or 0)/r[3]-c)<=.5]
v=[r[2] for r in q]; p=lambda n:round(100*sum(x>n for x in v)/len(v),1)
print('VERDE' if s<50 and c>=2.5 else 'AMARILLO' if s<60 and c>=1.5 else 'ROJO'); print(len(v),'parecidos; mediana',int(st.median(v)) if v else '-', '; pasan 50 mil:',p(5e4) if v else '-','% ; 100 mil:',p(1e5) if v else '-','%')
