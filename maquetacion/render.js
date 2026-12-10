// Uso: node maquetacion/render.js entrada.html salida.pdf
const {chromium} = require('playwright');
const path = require('path');
(async () => {
  const [, , entrada, salida] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(entrada), {waitUntil: 'networkidle'});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({path: salida, format: 'A5', printBackground: true, preferCSSPageSize: true});
  await b.close();
})();
