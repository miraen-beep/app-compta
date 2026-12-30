#!/usr/bin/env python3
"""Assemble chaque appli : index.src.html + store.js + graphes.css -> index.html (un seul fichier autonome)."""
import pathlib
ici = pathlib.Path(__file__).parent
store = (ici / "store.js").read_text()
graphes = (ici / "graphes.css").read_text()
for src in ici.glob("*/index.src.html"):
    src.with_name("index.html").write_text(src.read_text().replace("/*STORE*/", store).replace("/*GRAPHES*/", graphes)
        .replace("/*DONNEES*/", (src.parent / "donnees.js").read_text() if (src.parent / "donnees.js").exists() else ""))
    print("ok", src.parent.name)
