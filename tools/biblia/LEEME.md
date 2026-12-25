Texto para comprobar versículos antes de grabar (Reina-Valera 1909, dominio público):
`curl -sL -o $D/rv.json https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/SpaRV.json`
Uso: `json['books'][n]['chapters'][c-1]['verses'][v-1]['text']` (Génesis = 0, Mateo = 39). Leer siempre el capítulo entero.
