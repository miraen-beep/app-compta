#!/usr/bin/env python3
"""Assemble chaque appli à partir de index.src.html, store.js, graphes.css et donnees.js.
  <appli>/claude.html : page à ouvrir dans Claude (données synchronisées entre appareils)
  <appli>/index.html  : appli installable sur téléphone, servie en https (données sur l'appareil, marche sans réseau)
"""
import hashlib, json, pathlib
ici = pathlib.Path(__file__).parent
store = (ici / "store.js").read_text()
graphes = (ici / "graphes.css").read_text()
APPLIS = {
    "budget": ("Mon budget", "Budget", "#2f7d4f", "Répartir son argent du mois et suivre ses dépenses.", []),
    "entreprise": ("The Lab", "The Lab", "#fcea42", "Raconter ses soirées, suivre ses comptes, ses contrats et ses démarches.",
                   ["jspdf.umd.min.js"]),
    "repas": ("Mes repas de la semaine", "Repas", "#6fe3dd", "Repas végétariens, courses et cuisine de la semaine.", []),
}
SW = (ici / "sw.modele.js").read_text()
for app, (nom, court, couleur, desc, hors) in APPLIS.items():
    d = ici / app
    donnees = "".join((d / f).read_text() for f in ("donnees.js", "dessins.js", "labo.js") if (d / f).exists())
    page = (d / "index.src.html").read_text().replace("/*STORE*/", store).replace("/*GRAPHES*/", graphes).replace("/*DONNEES*/", donnees)
    (d / "claude.html").write_text(page)
    tete = f"""<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icone-180.png"><link rel="icon" type="image/png" href="icone-192.png">
<meta name="theme-color" content="{couleur}"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{court}">
<script>if('serviceWorker'in navigator&&/^http/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{{}});navigator.storage?.persist?.().catch(()=>{{}})</script>
</head><body>"""
    assert page.count("</head><body>") == 1
    pwa = page.replace("width=device-width,initial-scale=1", "width=device-width,initial-scale=1,viewport-fit=cover", 1).replace("</head><body>", tete).replace("https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/", "")
    (d / "index.html").write_text(pwa)
    (d / "manifest.webmanifest").write_text(json.dumps({
        "id": f"./{app}", "name": nom, "short_name": court, "description": desc, "lang": "fr", "start_url": "./", "scope": "./",
        "display": "standalone", "orientation": "portrait", "background_color": couleur, "theme_color": couleur,
        "icons": [{"src": "icone-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "icone-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "icone-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, ensure_ascii=False, indent=1))
    v = hashlib.sha256((pwa + SW).encode()).hexdigest()[:10]
    (d / "sw.js").write_text(SW.replace("__APPLI__", app).replace("__VERSION__", v).replace("__HORS__", json.dumps(hors)))
    print("ok", app, v)
