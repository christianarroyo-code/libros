---
name: propuesta-comercial
description: Redacta propuestas comerciales y presupuestos profesionales con estructura orientada a cerrar la venta y tres opciones de precio. Úsala cuando el usuario pida una propuesta, presupuesto, oferta, cotización o "propuesta para un cliente".
---

# Propuesta comercial

## Datos necesarios
Si faltan, pregúntalos todos juntos (no uno a uno): cliente y sector, persona de contacto y cargo, problema u objetivo del cliente (con sus palabras si es posible), servicios incluidos, rango de precio o tarifas, plazo, y cualquier condición especial.

Si el usuario tiene un documento de tarifas en el Project o en la conversación, úsalo. Nunca inventes precios: si no los tienes, deja `[PRECIO]` y avisa.

## Estructura
Sigue `plantilla.md` en este orden. Mantén la propuesta en 2–4 páginas.

## Reglas de redacción
- La primera frase menciona el problema del cliente, no a nosotros.
- Resultados concretos y medibles cuando sea posible; nunca prometas lo que no se puede garantizar.
- Tres opciones de precio (esencial, recomendada, completa). La recomendada se marca como tal.
- Tono profesional y cercano. Sin jerga innecesaria.
- Validez de la oferta: 30 días salvo que el usuario diga otra cosa.

## Checklist final (compruébala antes de entregar)
- [ ] El problema del cliente abre el documento
- [ ] Cada servicio se conecta con un beneficio
- [ ] 3 opciones de precio claras, con lo que incluye cada una
- [ ] Próximos pasos con fecha
- [ ] Sin precios inventados

## Ejemplo
**Entrada:** "Propuesta para una clínica dental de Castellón que quiere web nueva con reserva online. Tarifas en tarifas.md."

**Salida (extracto):** abre con "Hoy el 70 % de vuestras citas entran por teléfono en horario de consulta…" (si el dato lo dio el cliente), tres opciones con lo que incluye cada una y totales calculados con `scripts/totales.py`.

## Cálculo de precios
Si hay que sumar partidas, ejecuta `python scripts/totales.py partidas.csv` (columnas: concepto, horas, precio_hora, opcion). Nunca sumes de cabeza.

## Requisitos
Ejecución de código activada para el script. Sin ella, la Skill funciona pero avisa de que los totales deben revisarse a mano.
