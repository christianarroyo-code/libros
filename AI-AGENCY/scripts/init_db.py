#!/usr/bin/env python3
"""Crea (o actualiza) la memoria compartida SQLite y carga los datos base.

Uso:  python3 scripts/init_db.py [ruta.db]
Por defecto: memoria/agencia.db (ignorada por git: contiene datos privados).
Idempotente: se puede ejecutar varias veces sin duplicar nada.
"""
import sqlite3
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DB = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "memoria" / "agencia.db"

PROYECTOS = [
    ("chrisarroyo", "chrisarroyo.com", "propio", "https://chrisarroyo.com"),
    ("replicante", "Replicante", "propio", None),
]
AGENTES = ["director", "seo", "editorial", "visual", "publisher", "analytics", "webmaster",
           "replicante-creativo", "replicante-studio", "replicante-social", "comercial", "supervisor"]
PRESUPUESTOS = [  # Escenario A: 0 € extra. Cambiar solo con aprobación (nivel 3).
    ("api_claude", 0.0, "pausar"),
    ("imagenes", 0.0, "pausar"),
    ("video", 0.0, "pausar"),
    ("semrush_units", 0.0, "avisar"),
]


def main() -> None:
    DB.parent.mkdir(parents=True, exist_ok=True)
    con = sqlite3.connect(DB)
    con.executescript((RAIZ / "memoria" / "schema.sql").read_text(encoding="utf-8"))
    con.executemany("INSERT OR IGNORE INTO proyectos(id,nombre,tipo,url) VALUES (?,?,?,?)", PROYECTOS)
    con.executemany("INSERT OR IGNORE INTO agentes(id) VALUES (?)", [(a,) for a in AGENTES])
    con.executemany("INSERT OR IGNORE INTO presupuestos VALUES (?,?,?)", PRESUPUESTOS)
    con.commit()
    tablas = [r[0] for r in con.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")]
    print(f"OK {DB} · {len(tablas)} tablas: {', '.join(tablas)}")
    con.close()


if __name__ == "__main__":
    main()
