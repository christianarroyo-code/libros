// Genera portadas PNG 1080x1920 con la plantilla editorial.
// Uso: node render-editorial.js   (requiere Playwright)
const { chromium } = require('playwright');
const path = require('path');
const portadas = [
  { archivo: 'ed-01-genericas', titulo: '¿Por qué la IA|te da respuestas|*genéricas*?', objeto: '🗣️', ep: '01' },
  { archivo: 'ed-04-pdf', titulo: 'Le pasas un PDF|y se *inventa*|la mitad', objeto: '📄', dato: '40 páginas', ep: '04' },
  { archivo: 'ed-09-skill', titulo: 'Así le *enseñas*|a la IA a trabajar|como tú', objeto: '🧩', ep: '09' },
  { archivo: 'ed-12-informe', titulo: '3 horas de informe,|*4 minutos*|de revisión', objeto: '📊', dato: '12 clientes', ep: '12' },
  { archivo: 'ed-bloque-skills', estilo: 'bloque', titulo: 'Skills', sub: 'EN 1 MINUTO', objeto: '🧩', ep: '09' },
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const x of portadas) {
    const { archivo, ...params } = x;
    await p.goto('file://' + path.join(__dirname, 'portada-editorial.html') + '?' + new URLSearchParams(params));
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(__dirname, 'ejemplos', archivo + '.png') });
  }
  await b.close();
  console.log('Portadas editoriales generadas en plantillas/ejemplos/');
})();
