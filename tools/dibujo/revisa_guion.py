#!/usr/bin/env python3
# revisa_guion.py zk/GUIONES_ZK_XXdic.md -> semáforo antes de pedir la voz: duración, citas, títulos y parecido con los guiones anteriores
import re,sys,glob,os
NOTAS=('Portada:','Toma','Continúa a:','Emoción:','Brecha:','Segundo gancho:','La verían porque:','Ganchos probados:','Caída:','Para compartir:')
R=os.path.dirname(os.path.abspath(__file__))+'/../../zk/'; F=sys.argv[1]
nz=lambda t: re.sub(r'[^a-záéíóúñü0-9 ]','',re.sub(r'\[[^\]]*\]','',t).lower()).split()
def lee(p):
    s=re.split(r'\n# En reserva',open(p).read())[0]; O=[]
    for b in s.split('\n## ')[1:]:
        L=[l for l in b.split('\n')[1:] if l.strip() and not l.startswith(NOTAS)]
        m=re.search(r't[íi]tulo: *(.*)',b.split('\n')[0])
        if m and len(L)>4: O.append(dict(id=b.split('·')[0].strip(),tit=m.group(1).strip(),L=L,w=nz(' '.join(L)),raw=b))
    return O
def dia(p):
    m=re.search(r'ZK_(\d+)(dic|ene)\.md',p); return -1 if not m else int(m.group(1))+(31 if m.group(2)=='ene' else 0)
A=lee(F); V=[g for p in sorted([q for q in glob.glob(R+'GUIONES_ZK_*.md') if dia(q)>=24],key=dia) if dia(p)<dia(F) for g in lee(p)][-12:]
gr=lambda w,n=6:{' '.join(w[i:i+n]) for i in range(len(w)-n+1)}; mal=0; cie=lambda g:' '.join(nz(g['L'][-1])[:2]); ini=lambda g:' '.join(nz(g['L'][0])[:2])
print('comparado con',len(V),'guiones anteriores')
for g in A:
    X=[]; s=len(g['w'])/2.8
    if not 38<=s<=60: X.append(f'dura ≈{s:.0f} s (38–60)')
    if len(re.findall(r'\[[^\]]*\d+:\d+',g['raw']))<3: X.append('menos de 3 citas comprobables')
    # regla 74 (hook): se escriben y no pueden quedar vagas
    nota=lambda k:(re.search(r'^'+k+r': *(.+)$',g['raw'],re.M) or [0,''])[1].strip()
    if not 1<=len(nz(nota('Emoción')))<=2: X.append('falta «Emoción:» en UNA palabra')
    if '?' not in nota('Brecha'): X.append('falta «Brecha:» escrita como pregunta concreta')
    if len(nz(nota('Segundo gancho')))<4: X.append('falta «Segundo gancho:» (qué se abre entre el s 5 y el 10)')
    # regla 75 (Víctor completo): lo que se puede comprobar solo
    for k,n in (('La verían porque',5),('Caída',4),('Para compartir',4)):
        if len(nz(nota(k)))<n: X.append(f'falta «{k}:»')
    if nota('Ganchos probados').count('|')<3: X.append('falta «Ganchos probados:» (4 versiones separadas por |)')
    t=' '.join(g['w'])
    if re.search(r'\b(y luego|y después|y entonces)\b',t): print('AVISO ',g['id'],'dice «y luego / y después / y entonces»: mejor «pero» o «por eso» (no bloquea: el Ángel gigante, el mejor del 30 dic., lo usa)')
    if re.match(r'(si eres (cristian|creyente|católic)|para (los|todos los) (cristian|creyente))',t): X.append('el gancho filtra gente')
    if not re.search(r'\b(pero|por eso|hasta que|sin embargo)\b',t): X.append('ningún «pero / por eso»: historia plana')
    if '?' not in g['tit']: X.append('título sin pregunta')
    if set(nz(g['tit']))==set(nz(g['L'][0])): print('AVISO ',g['id'],'título = primera frase (permitido: así salieron los mejores del 30 y 31 dic.)')
    for v in V:
        c=gr(g['w'])&gr(v['w'])
        if len(c)>2: X.append(f"repite {len(c)} trozos de «{v['id']}»: {sorted(c)[0]}")
    n=sum(cie(v)==cie(g) for v in V+[a for a in A if a is not g])
    if n>=3: X.append(f'cierre «{cie(g)}…» ya usado {n} veces')
    mal+=bool(X); print('ROJO ' if X else 'VERDE',g['id'],f'≈{s:.0f} s',*['\n      - '+x for x in X])
q=sum(g['L'][0].strip().endswith('?') for g in A); b=sum(g['L'][-1].strip().endswith((':','?')) for g in A)
print(f'tanda: {q} de {len(A)} abren con pregunta; {b} de {len(A)} cierran empalmando con dos puntos o pregunta'); 
if q==len(A): print('AVISO  las 4 abren con pregunta: es lo que gana en nuestra página, pero que ninguna pregunta se parezca a otra')
sys.exit(1 if mal else 0)
