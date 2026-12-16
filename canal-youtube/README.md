# Canal de YouTube · Chris Arroyo · IA con método

Canal sin cara, narrado con tu voz clonada y animado en código, que enseña a autónomos y pymes a usar Claude. Lleva tráfico al libro *Dominar Claude* y a la formación.

| Archivo | Qué es |
|---|---|
| `CANAL.md` | **La biblia del canal** (paso 1): nicho, público, estilo, voz, identidad y reglas |
| `SISTEMA.md` | Cómo funcionan los 4 pasos y qué parte haces tú |
| `PUESTA-EN-MARCHA.md` | Crear y personalizar el canal (25 min, solo tú) |
| `calendario.md` | Los 8 primeros vídeos largos y 28 Shorts |
| `marca/` | Avatar, banner, marca de agua y miniaturas en pixel (`node canal-youtube/marca/render-marca.js`). Versión editorial en `marca/editorial/` |
| `videos/NNN-slug/` | Cada vídeo: `guion.md`, `voz.txt` (lo que lee tu voz), `metadatos.md`, `miniatura.png` y, al final, `video.mp4` |

## Producir un vídeo (paso 3)

```bash
cd canal-youtube
# 1. Tiempos: estimados (sin audio) o ajustados a tu voz
python3 motor/tiempos.py videos/001-respuestas-genericas [videos/001-respuestas-genericas/voz.wav]
# 2. Capturas para revisar escenas sueltas (segundos)
node motor/render.js videos/001-respuestas-genericas --fotos 5,60,120
# 3. Vídeo final 1080p con tu voz (unos 10–15 min de render)
node motor/render.js videos/001-respuestas-genericas --audio voz.wav
```

- `motor/pixel.html` + `motor/pixel-arte.js`: el escenario pixel 1920×1080 (sprites, fondos, cuadro de diálogo sincronizado con la voz y casillas de misión). `motor/editorial.html` es la alternativa editorial (`--motor editorial`).
- `videos/NNN/escenas.js`: las escenas de cada vídeo en pixel. Cada animación se engancha a la palabra que la dispara, así que al cambiar la voz todo se vuelve a sincronizar solo.
- Los `.mp4` y `.wav` no se suben a git (pesan mucho).
