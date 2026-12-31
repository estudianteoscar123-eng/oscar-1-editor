# datos del día para voz.py: videos 29 a 32
GUION='/home/user/oscar-1-editor/zk/GUIONES_ZK_31dic.md'; IDS=(29,30,31,32)
PAUSA={29:[('Entonces de qué',.12),('El que no cabía',.3),('Por ti',.25)],30:[('Ahora imagina que',.2),('No Hace todo',.25),('Hasta el cielo huyó',.15)],31:[('Le sale de',.3),('También tú',.3)],32:[('Pero hay otra',.2),('Así que tal',.3)]}
ROJO={29:['grande','gloria','saltamontes','cielo','dios','pesebre'],30:['dios','huyendo','todo','nombres','fuera','lágrimas'],31:['jesús','fuego','coronas','boca','guerra','todos'],32:['ángel','relámpago','muertos','escalofríos','señor','viste']}
INICIO={29:['¿Qué tan grande','es Dios?'],30:['¿Qué va a pasar','el día que veas','a Dios?'],31:['¿Cómo va a volver','Jesús?'],32:['¿Qué te pasaría','si vieras un ángel','de verdad?']}
UNA={'gloria','boca'}
# portada del 32: la frase completa en una sola pantalla (se aplica después de voz.py)
def retoca():
    import json; p='/home/user/oscar-1-editor/video-editor/public/z32/voz.json'; d=json.load(open(p)); S=d['subs']; i=next(k for k,q in enumerate(S) if q['l'][0].startswith('Temblaron'))
    if len(S[i]['l'])==1: return
    y=next(q['s'] for q in d['w'] if q['w']=='y' and q['s']>S[i]['s']); a,b=S[i],S[i+1]; S[i]={**a,'e':y,'l':['Temblaron,']}; S[i+1]={**b,'s':y,'l':['y quedaron','como muertos.'],'z':a['z'],'t':[q['s'] for q in d['w'] if y-.01<q['s']<b['s']+.2]}; S[i]['t']=S[i]['t'][:1]; json.dump(d,open(p,'w'),ensure_ascii=False)
if __name__=='__main__': retoca()
