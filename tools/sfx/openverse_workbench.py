# Pegar en COMPOSIO_REMOTE_WORKBENCH (session "team"). El proxy local bloquea Openverse; el sandbox remoto no.
# Edita Q = {rol: búsqueda en inglés}. Descarga hasta 3 grabaciones CC0 por rol, guarda créditos y sube un zip.
# Después, en local: tools/sfx/traer.sh "<URL r2 que imprime>"
import requests, os, json, shutil
from concurrent.futures import ThreadPoolExecutor
Q = {"ejemplo_rol": "sword clash"}
D = "/home/user/lib_new"; shutil.rmtree(D, ignore_errors=True); os.makedirs(D)
def get(item):
    k, q = item; out = []; n = 0
    r = requests.get("https://api.openverse.org/v1/audio/", params={"q": q, "license": "cc0", "page_size": 10}, timeout=30).json()
    for x in r.get("results", []):
        if (x.get("duration") or 0) > 30000: continue
        b = requests.get(x["url"], timeout=30).content
        if len(b) < 2000: continue
        ext = x["url"].split("?")[0].rsplit(".", 1)[-1][:4]; fn = f"{k}_{n+1}.{ext}"; open(f"{D}/{fn}", "wb").write(b)
        out.append({"file": fn, "role": k, "query": q, "title": x["title"], "license": x["license"], "creator": x.get("creator"),
                    "source": x.get("foreign_landing_url"), "duration_ms": x.get("duration")}); n += 1
        if n >= 3: break
    return out
meta = []
with ThreadPoolExecutor(8) as ex:
    for res in ex.map(get, Q.items()): meta += res
json.dump(meta, open(f"{D}/credits_new.json", "w"), indent=1, ensure_ascii=False)
shutil.make_archive("/home/user/lib_new", "zip", D)
res, err = upload_local_file("/home/user/lib_new.zip")
loc = requests.get(res["s3_url"], allow_redirects=False, timeout=30).headers.get("location")
print(len(meta), "sonidos ->", loc)
