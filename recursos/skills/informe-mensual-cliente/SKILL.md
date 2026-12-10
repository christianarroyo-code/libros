---
name: informe-mensual-cliente
description: Elabora el informe mensual de resultados para un cliente a partir de datos (CSV, Excel, conectores de analítica) con comparación, explicación y próximos pasos. Úsala cuando el usuario pida un informe mensual, reporte de resultados, informe de cliente o resumen de rendimiento.
---

# Informe mensual de cliente

## Datos
Usa los archivos o conectores disponibles. Haz todos los cálculos con la herramienta de análisis o ejecución de código, nunca de cabeza.

## Estructura
1. **Resumen ejecutivo** (5 líneas): qué fue bien, qué no, qué haremos.
2. **KPI principales**: tabla con mes actual, mes anterior, variación % y mismo mes del año anterior si existe.
3. **Qué explica los cambios**: hipótesis basadas en los datos, indicando cuáles son seguras y cuáles probables.
4. **Trabajo realizado este mes** (si el usuario lo proporciona).
5. **Próximos pasos**: 3–5 acciones con objetivo medible.
6. **Gráficos**: 2–4, simples y con título que diga la conclusión.

## Reglas
- Lenguaje para alguien que no es experto.
- No ocultes los malos resultados; explícalos y propone acción.
- Si faltan datos, dilo explícitamente.

## Ejemplo
**Entrada:** CSV de Google Analytics de octubre y septiembre + "Cliente: tienda de muebles. Este mes cambiamos las fotos de producto."

**Salida (extracto del resumen ejecutivo):** "Las sesiones bajaron un 4 % (estacional, igual que en 2025), pero la conversión subió del 1,1 % al 1,4 %, coincidiendo con las fotos nuevas. Probable, no seguro: hay que confirmarlo en noviembre. Próximo paso: aplicar las fotos nuevas a las 30 fichas restantes."

## Requisitos
Ejecución de código o herramienta de análisis activada para los cálculos y gráficos.
