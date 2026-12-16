// Renderiza un vídeo del canal a MP4, fotograma a fotograma.
// Estilos: --motor pixel (por defecto, escenas.js) | editorial (escenas-editorial.js)
// Uso: node canal-youtube/motor/render.js videos/NNN-slug [--motor pixel] [--audio voz.wav] [--fps 25] [--desde 0 --hasta 20] [--salida video.mp4]
//      node canal-youtube/motor/render.js videos/NNN-slug --fotos 3,40,95   (capturas PNG para revisar)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const carpeta = path.resolve(__dirname, '..', args[0]);
const linea = JSON.parse(fs.readFileSync(path.join(carpeta, 'linea-de-tiempo.json'), 'utf8'));
const fps = +opt('fps', 25);
const desde = +opt('desde', 0), hasta = +opt('hasta', linea.duracion);
const audio = opt('audio');
const salida = path.resolve(carpeta, opt('salida', 'video.mp4'));
const motor = opt('motor', 'pixel');
const escenas = motor === 'pixel' ? 'escenas.js' : 'escenas-editorial.js';

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('console', m => m.type() === 'warning' && console.warn('[página]', m.text()));
  p.on('pageerror', e => { console.error('[página]', e.message); process.exitCode = 1; });
  await p.goto('file://' + path.join(__dirname, motor + '.html'));
  await p.evaluate(l => { window.LINEA = l; }, linea);
  await p.addScriptTag({ path: path.join(carpeta, escenas) });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => window.seek(0));
  await p.waitForTimeout(300);

  const fotos = opt('fotos');
  if (fotos) {
    for (const t of fotos.split(',').map(Number)) {
      await p.evaluate(t => window.seek(t), t);
      await p.screenshot({ path: path.join(carpeta, `captura-${t}.png`) });
    }
    await b.close(); return;
  }

  const ff = ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-'];
  if (audio) ff.push('-ss', String(desde), '-to', String(hasta), '-i', path.resolve(carpeta, audio));
  ff.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(fps));
  if (audio) ff.push('-c:a', 'aac', '-b:a', '192k', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-shortest');
  ff.push('-movflags', '+faststart', salida);
  const enc = spawn('ffmpeg', ff, { stdio: ['pipe', 'inherit', 'inherit'] });

  const total = Math.round((hasta - desde) * fps);
  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    const t = desde + i / fps;
    await p.evaluate(t => window.seek(t), t);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!enc.stdin.write(buf)) await new Promise(r => enc.stdin.once('drain', r));
    if (i % (fps * 10) === 0) process.stdout.write(`\r${Math.round(100 * i / total)} %  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }
  enc.stdin.end();
  await new Promise(r => enc.on('close', r));
  await b.close();
  console.log(`\nListo: ${salida}`);
})();
