---
name: "wifi"
description: "Averiguar qué frena el wifi de casa en un PC con Windows: señal, banda (2,4 o 5 GHz), canal, redes vecinas, latencia, velocidad y aparatos conectados, con los arreglos ordenados por impacto. Solo lee y no pide contraseñas. Usar cuando diga que el wifi va lento, que mire su router, qué frena su internet o quién está conectado."
---

# Diagnóstico de wifi (Windows)

## 1. Comprobar dónde se ejecuta

Tiene que correr **en el PC de casa, conectado a ese wifi** (sesión **Local** en la app de escritorio). Una sesión en la nube no llega al router: en ese caso, generar el archivo de doble clic y pedir el informe.

```bash
bash .claude/skills/wifi/generar-cmd.sh diagnostico-wifi.cmd
```

## 2. Medir

Preguntar la velocidad contratada y en qué sitio de la casa está. Avisar de que el test puede gastar unos 300 MB. Desde la carpeta de esta skill:

```bash
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/diagnostico.ps1 -Contratada 600 -Lugar "dormitorio"
```

Opciones: `-SinVelocidad` (no gasta datos) y `-SinAparatos` (no busca aparatos). Repetir junto al router y donde va lento: comparar los dos sitios separa cobertura de línea.

Si Windows no deja leer la señal: Configuración > Privacidad y seguridad > Ubicación.

## 3. Explicar

- Empezar por el veredicto en una frase y seguir con los arreglos por orden de impacto, diciendo dónde se hace cada uno.
- Si el wifi no es el culpable, decirlo.
- Por wifi es normal obtener cerca de la mitad de la velocidad teórica del enlace.
- «Conexiones abiertas» por app no es consumo. No presentarlo como tal.
- «Sin nombre» no significa intruso. Lo eficaz contra un intruso es cambiar la clave del wifi.

## Límites

- No cambiar nada del PC ni del router sin explicarlo y tener un sí para ese cambio.
- No pedir la clave del router: los cambios en su panel los hace la persona.
- Usarlo solo en la red propia. El repo es **público**: no subir informes, nombres de red ni claves.
