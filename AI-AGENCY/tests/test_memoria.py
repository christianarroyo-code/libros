"""Pruebas de la memoria compartida: creación idempotente, anti-duplicados y separación por proyecto.
Ejecutar: python3 -m unittest discover -s tests
"""
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


class TestMemoria(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.db = Path(self.tmp.name) / "t.db"
        for _ in range(2):  # dos veces: debe ser idempotente
            subprocess.run([sys.executable, str(RAIZ / "scripts" / "init_db.py"), str(self.db)], check=True, capture_output=True)
        self.con = sqlite3.connect(self.db)
        self.con.execute("PRAGMA foreign_keys = ON")

    def tearDown(self):
        self.con.close()
        self.tmp.cleanup()

    def test_semillas_sin_duplicar(self):
        self.assertEqual(self.con.execute("SELECT count(*) FROM agentes").fetchone()[0], 12)
        self.assertEqual(self.con.execute("SELECT count(*) FROM proyectos").fetchone()[0], 2)

    def test_ejecucion_idempotente(self):
        q = "INSERT INTO ejecuciones(agente_id, clave_idempotencia) VALUES ('webmaster','webmaster:2026-12-21')"
        self.con.execute(q)
        with self.assertRaises(sqlite3.IntegrityError):
            self.con.execute(q)

    def test_contenido_duplicado(self):
        q = "INSERT INTO contenidos(proyecto_id, canal, titulo, slug) VALUES ('chrisarroyo','blog','X','x')"
        self.con.execute(q)
        with self.assertRaises(sqlite3.IntegrityError):
            self.con.execute(q)

    def test_proyecto_inexistente_rechazado(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.con.execute("INSERT INTO incidencias(proyecto_id,url,tipo,severidad) VALUES ('nope','u','404','baja')")

    def test_estado_invalido_rechazado(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.con.execute("UPDATE agentes SET estado='inventado' WHERE id='seo'")


if __name__ == "__main__":
    unittest.main()
