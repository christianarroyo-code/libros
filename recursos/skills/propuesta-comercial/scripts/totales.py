"""Suma partidas de un presupuesto por opción.

Uso: python totales.py partidas.csv [iva]
CSV con columnas: concepto, horas, precio_hora, opcion (esencial|recomendada|completa).
Una partida de la opción esencial se incluye también en recomendada y completa;
una de recomendada, también en completa.
"""
import csv
import sys

NIVELES = ["esencial", "recomendada", "completa"]


def main(ruta, iva=21.0):
    totales = dict.fromkeys(NIVELES, 0.0)
    with open(ruta, newline="", encoding="utf-8") as f:
        for n, fila in enumerate(csv.DictReader(f), start=2):
            opcion = fila["opcion"].strip().lower()
            if opcion not in NIVELES:
                sys.exit(f"Línea {n}: opción desconocida '{opcion}'")
            horas = float(fila["horas"].replace(",", "."))
            precio = float(fila["precio_hora"].replace(",", "."))
            if horas <= 0 or precio <= 0:
                sys.exit(f"Línea {n}: horas y precio deben ser mayores que 0")
            for nivel in NIVELES[NIVELES.index(opcion):]:
                totales[nivel] += horas * precio
    for nivel in NIVELES:
        base = round(totales[nivel], 2)
        print(f"{nivel:12} base {base:>10.2f} €  IVA {iva:g} % {base * iva / 100:>9.2f} €  total {base * (1 + iva / 100):>10.2f} €")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 21.0)
