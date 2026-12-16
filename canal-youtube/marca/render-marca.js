// Genera avatar, banner, marca de agua y miniaturas del canal.
// Uso: node canal-youtube/marca/render-marca.js [pixel|editorial]   (requiere Playwright)
const { chromium } = require('playwright');
const path = require('path');
const estilo = process.argv[2] || 'pixel';   // pixel (por defecto) | editorial
const plantilla = estilo === 'pixel' ? 'marca-pixel.html' : 'marca.html';
const piezas = [
  { archivo: 'avatar', w: 800, h: 800, pieza: 'avatar' },
  { archivo: 'banner', w: 2560, h: 1440, pieza: 'banner' },
  { archivo: 'marca-agua', w: 150, h: 150, pieza: 'agua', transparente: true },
  { archivo: '../videos/001-respuestas-genericas/miniatura', w: 1280, h: 720, pieza: 'miniatura',
    titulo: 'Respuestas|*genéricas*', ep: '01', apoyo: 'CÓMO ARREGLARLO EN 5 PASOS', escena: 'email', sello: 'GENÉRICO' },
];
(async () => {
  const b = await chromium.launch();
  for (const { archivo, w, h, transparente, ...params } of piezas) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('file://' + path.join(__dirname, plantilla) + '?' + new URLSearchParams(params));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(__dirname, archivo + '.png'), omitBackground: !!transparente });
    await p.close();
  }
  await b.close();
  console.log('Piezas de marca generadas.');
})();
