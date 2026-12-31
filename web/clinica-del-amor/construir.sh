#!/bin/bash
# Une todo en un solo archivo: index.html
cd "$(dirname "$0")"; V=../../video-editor; NODE_PATH=$V/node_modules $V/node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --log-level=warning --outfile=/tmp/clinica.js && python3 - <<'P'
import base64
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
s=open('src/pagina.html').read().replace('__FUNNEL__',b('src/Funnel.woff2')).replace('__FIGTREE__',b('src/Figtree.woff2')).replace('__JS__',open('/tmp/clinica.js').read().replace('</script','<\\/script'))
open('index.html','w').write(s); print('index.html',round(len(s)/1e3),'KB')
P
