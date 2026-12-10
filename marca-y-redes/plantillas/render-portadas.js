// Genera portadas PNG 1080x1920 a partir de una lista.
// Uso: node render-portadas.js   (requiere Playwright)
const { chromium } = require('playwright');
const path = require('path');
const portadas = [
  { archivo: '01-hablas-mal', l1: 'LE ESTÁS HABLANDO', l2: 'MAL A LA IA', icono: '🗣️' },
  { archivo: '04-pdf', l1: 'SI LE PASAS PDFs', l2: 'HAZ ESTO', icono: '📄', tag: 'CAP. 5' },
  { archivo: '09-skill', l1: 'ENSÉÑALE A LA IA', l2: 'A TRABAJAR COMO TÚ', icono: '🧩' },
  { archivo: '20-app', l1: 'HICISTE UNA APP CON IA', l2: 'REVISA ESTO', icono: '⚠️' },
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const x of portadas) {
    const q = new URLSearchParams({ l1: x.l1, l2: x.l2, icono: x.icono, ...(x.tag ? { tag: x.tag } : {}), ...(x.foto ? { foto: x.foto } : {}) });
    await p.goto('file://' + path.join(__dirname, 'portada.html') + '?' + q.toString());
    await p.screenshot({ path: path.join(__dirname, 'ejemplos', x.archivo + '.png') });
  }
  await b.close();
  console.log('Portadas generadas en plantillas/ejemplos/');
})();
