// Escenas del vídeo 001 · método CLARO · estilo pixel
// Cada animación se engancha a la palabra que la dispara (w('palabra')): se resincroniza sola con la voz.
(() => {
const { A } = window;
const { sprite, SPR } = A;
const ini = e => LINEA.escenas.find(x => x.escena === e).inicio;
const W = e => (pal, n = 1) => {
  let k = 0;
  for (const f of LINEA.frases.filter(f => f.escena === e))
    for (const w of f.palabras)
      if (w.p.toLowerCase().replace(/[^\wáéíóúüñ]/g, '').startsWith(pal.toLowerCase()) && ++k === n) return w.i - ini(e);
  console.warn('palabra no encontrada', e, pal); return 0;
};
const frasesDe = e => LINEA.frases.filter(f => f.escena === e);
const azu = (t, id = 'azu', px = 8) => sprite(Math.floor(t * 2.5) % 2 ? SPR.azu2 : SPR.azu, px);
const mesa = (x, y, w) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:24px;background:#7A4A2A;box-shadow:0 8px 0 #5A341C"></div>
  <div class="abs" style="left:${x + 24}px;top:${y + 32}px;width:24px;height:200px;background:#5A341C"></div>
  <div class="abs" style="left:${x + w - 48}px;top:${y + 32}px;width:24px;height:200px;background:#5A341C"></div>`;

const PROMPT_POBRE = 'Escríbeme un email para mis clientes.';
const RESP_GENERICA = 'Estimado cliente: Esperamos que se encuentre bien. Le escribimos para informarle de algunos cambios en nuestros servicios. Nos vemos obligados a actualizar nuestras tarifas. Disculpe las molestias...';
const PARTES = [
  { l: 'C', nombre: 'CONTEXTO', preg: '¿Quién eres y cuál es la situación?',
    txt: 'Clínica de fisioterapia en Castellón, unos 300 pacientes habituales. 3 años sin subir precios. Trato de tú, cercano.' },
  { l: 'L', nombre: 'LOGRO', preg: '¿Qué quieres conseguir y para qué?',
    txt: 'Comunicar que la sesión pasa de 40 € a 45 € en marzo, y que se vaya el menor número posible de pacientes.' },
  { l: 'A', nombre: 'APORTACIONES', preg: 'Los datos que solo tienes tú',
    txt: 'Nueva máquina de ondas de choque. Abrimos los sábados. Los bonos de 10 sesiones comprados antes de marzo mantienen el precio.' },
  { l: 'R', nombre: 'REGLAS', preg: 'Tono, extensión y lo que NO quieres',
    txt: 'Máximo 150 palabras. Nada de «nos vemos obligados». Sin pedir perdón. Una sola llamada a la acción: el bono.' },
  { l: 'O', nombre: 'OUTPUT', preg: 'El formato exacto que quieres',
    txt: '3 asuntos para elegir, el email completo y una versión de 2 líneas para WhatsApp.' },
];
const resaltaA = s => A.esc(s).replace('ondas de choque', '<span class="hl">ondas de choque</span>')
  .replace('los sábados', '<span class="hl">los sábados</span>').replace('mantienen el precio', '<span class="hl">mantienen el precio</span>');

// casillas C L A R O del HUD (escenas 4–9)
const slots = document.getElementById('slots');
slots.innerHTML = PARTES.map(p => `<span>${p.l}</span>`).join('');
window.SLOTS = t => {
  const vis = t >= ini(4) && t < ini(10);
  slots.style.display = vis ? 'flex' : 'none';
  if (!vis) return;
  [...slots.children].forEach((s, i) => {
    const e = 4 + i, ent = t >= ini(e), sig = t >= ini(e + 1);
    s.className = sig ? 'hecho' : ent ? 'on' : '';
  });
};

window.ESCENAS = {
// 1 · Gancho: el prompt pobre en el monitor y la respuesta genérica
1: {
  build(el) {
    el.innerHTML = A.fondoDespacho() + mesa(320, 640, 1280) + A.monitor('mon1', 920, 480) +
      `<div class="abs" id="planta1" style="left:400px;top:568px">${sprite(SPR.planta, 8)}</div>
       <div class="abs" id="azu1" style="left:1400px;top:512px"></div>
       <div class="abs chip" id="sello1" style="left:1060px;top:360px;background:var(--acento);color:var(--papel);font-size:64px;padding:10px 28px;transform:rotate(-8deg)">GENÉRICO</div>`;
    const m = el.querySelector('#mon1'); m.style.left = '440px'; m.style.top = '64px';
    m.querySelector('.pantalla').innerHTML = `
      <div class="silk" style="font-size:20px;color:var(--gris);text-align:right">TÚ</div>
      <div style="display:flex;justify-content:flex-end"><div id="p1" style="background:var(--tinta);color:var(--papel);padding:12px 18px;font-size:30px"></div></div>
      <div class="silk" style="font-size:20px;color:var(--gris);margin-top:18px">IA</div>
      <div id="r1" style="background:#fff;border:4px solid var(--papel2);padding:14px 18px;font-size:27px;color:#6E675F;line-height:1.3"></div>
      <div id="t1" class="abs" style="inset:0;background:var(--papel);display:flex;align-items:center;justify-content:center;text-align:center;font-size:58px;line-height:1.25;padding:30px"></div>`;
  },
  update(el, t) {
    const w = W(1);
    el.querySelector('#azu1').innerHTML = azu(t);
    A.escribe(el.querySelector('#p1'), PROMPT_POBRE, t, .3, 22, t < 2.2);
    A.escribe(el.querySelector('#r1'), RESP_GENERICA, t, 2.2, 60, false);
    A.pop(el.querySelector('#sello1'), t, w('cualquiera'));
    el.querySelector('#sello1').style.transform += ' rotate(-8deg)';
    const t1 = el.querySelector('#t1'), tp = w('problema') - .2;
    t1.style.visibility = t >= tp ? 'visible' : 'hidden';
    if (t >= tp) A.oculta(el.querySelector('#sello1'), t, tp);
    t1.innerHTML = t < w('buena') - .2
      ? '<div>EL PROBLEMA NO ES LA IA.<br><span style="color:var(--acento)">ES CÓMO SE LO PIDES.</span></div>'
      : '<div>SE ARREGLA EN<br><span style="color:var(--acento);font-size:110px">5 PASOS</span></div>';
  },
},
// 2 · La misión: método CLARO
2: {
  build(el) {
    el.innerHTML = A.fondoAzotea() + `
      <div class="abs caja silk" id="tit2" style="left:310px;top:150px;width:1300px;padding:22px 30px;text-align:center;font-size:40px;font-weight:700">
        DE RESPUESTA GENÉRICA A RESPUESTA <span style="color:var(--acento)">ÚTIL</span></div>
      <div class="abs" style="left:0;right:0;top:300px;display:flex;justify-content:center;gap:34px" id="claro">
        ${PARTES.map(p => `<div style="text-align:center"><div class="silk" style="width:200px;height:200px;background:var(--amarillo);border:8px solid var(--tinta);
          box-shadow:inset 0 0 0 8px #FFE7A3,10px 10px 0 var(--tinta);font-size:150px;font-weight:700;color:var(--tinta);line-height:184px">${p.l}</div>
          <div class="silk" style="margin-top:18px;font-size:22px;font-weight:700;background:var(--tinta);color:var(--papel);padding:4px 8px;display:inline-block">${p.nombre}</div></div>`).join('')}
      </div>
      <div class="abs" id="caso2" style="left:0;right:0;top:620px;text-align:center">
        <span class="chip" style="background:var(--papel);color:var(--tinta)">★ MISIÓN: CLÍNICA DE FISIO · SUBIR PRECIOS SIN PERDER PACIENTES</span></div>`;
  },
  update(el, t) {
    const w = W(2);
    A.in(el.querySelector('#tit2'), t, .1);
    [...el.querySelector('#claro').children].forEach((c, i) => A.pop(c, t, w('claro') - .3 + i * .2));
    A.in(el.querySelector('#caso2'), t, w('clínica') - .2);
  },
},
// 3 · La prueba del becario brillante
3: {
  build(el) {
    el.innerHTML = A.fondoDespacho() + `
      <div class="abs" id="beca3" style="top:420px">${sprite(SPR.becario, 20)}</div>
      <div class="abs silk" id="tag3" style="left:240px;top:330px"><span class="chip" style="background:var(--tinta);color:var(--amarillo);border-color:var(--papel)">BECARIO BRILLANTE · DÍA 1</span></div>
      <div class="abs caja" id="nota3" style="left:880px;top:150px;width:620px;padding:26px 30px;background:#FFE7A3;box-shadow:inset 0 0 0 6px #FFD877,8px 8px 0 var(--tinta)">
        <div class="silk" style="font-size:20px;color:var(--amarillo2);font-weight:700">LO QUE LE DAS</div>
        <div style="font-size:46px;line-height:1.2;margin-top:8px">«Escríbeme un email para mis clientes.»</div></div>
      <div class="abs caja" id="preg3" style="left:880px;top:430px;width:620px;padding:22px 30px;font-size:44px;line-height:1.2">¿Podría hacerlo <span style="color:var(--acento)">bien</span> con solo esto?</div>
      <div class="abs" id="no3" style="left:880px;top:640px"><span class="chip" style="background:var(--acento);color:var(--papel);font-size:32px">✗ LE FALTA CONTEXTO</span></div>
      <div class="abs silk" id="duda3" style="left:420px;top:300px;font-size:90px;font-weight:700;color:var(--amarillo)">?</div>`;
  },
  update(el, t) {
    const w = W(3);
    // el becario entra andando desde la izquierda, a saltos
    const tb = w('becario') - .3, k = A.paso(A.p(t, tb, 1.2), 8);
    const b = el.querySelector('#beca3');
    b.style.left = A.snap(-260 + k * 560) + 'px';
    b.style.transform = k < 1 && Math.floor(t * 6) % 2 ? 'translateY(-8px)' : 'none';
    A.in(el.querySelector('#tag3'), t, tb + 1.3);
    A.in(el.querySelector('#nota3'), t, w('imagina') - .2);
    A.in(el.querySelector('#preg3'), t, w('podría') - .2);
    const d = el.querySelector('#duda3'); d.style.visibility = t >= w('podría') && A.parpadeo(t, 2) ? 'visible' : 'hidden';
    A.pop(el.querySelector('#no3'), t, w('contexto') - .3);
  },
},
};

// 4–8 · Las cinco letras: casilla grande + registro de misión que se va rellenando
PARTES.forEach((parte, i) => {
  const e = 4 + i;
  window.ESCENAS[e] = {
    build(el) {
      el.innerHTML = A.fondoDespacho() + `<div class="abs" style="inset:0;background:rgba(29,26,23,.55)"></div>
        <div class="abs" style="left:96px;top:150px;width:520px">
          <div class="silk" id="letra" style="width:300px;height:300px;background:var(--amarillo);border:10px solid var(--tinta);
            box-shadow:inset 0 0 0 10px #FFE7A3,12px 12px 0 #000;font-size:230px;font-weight:700;color:var(--tinta);text-align:center;line-height:276px">${parte.l}</div>
          <div class="silk" id="nombre" style="margin-top:34px;font-size:52px;font-weight:700;color:var(--papel)">${parte.nombre}</div>
          <div id="preg" style="margin-top:10px;font-size:34px;color:var(--amarillo);line-height:1.25">${A.esc(parte.preg)}</div>
        </div>
        <div class="abs caja" style="left:680px;top:136px;width:1160px;padding:26px 34px 30px">
          <div class="silk" style="font-size:22px;font-weight:700;color:var(--acento);margin-bottom:16px">▶ TU PROMPT · REGISTRO DE MISIÓN</div>
          ${PARTES.slice(0, i + 1).map((p, k) => `
            <div style="display:flex;gap:18px;margin-bottom:${k === i ? 0 : 12}px;${k === i ? '' : 'opacity:.55'}">
              <div class="silk" style="flex:0 0 48px;height:48px;background:${k === i ? 'var(--acento)' : 'var(--tinta)'};color:var(--papel);
                font-size:30px;font-weight:700;text-align:center;line-height:48px">${p.l}</div>
              <div class="${k === i ? 'actual' : ''}" style="font-size:${k === i ? 36 : 24}px;line-height:1.3;padding-top:${k === i ? 2 : 8}px">${k === i ? '' : (k === 2 ? resaltaA(p.txt) : A.esc(p.txt))}</div>
            </div>`).join('')}
        </div>`;
      if (parte.l === 'R') el.insertAdjacentHTML('beforeend', `
        <div class="abs" id="prohib" style="left:96px;top:640px;display:flex;gap:16px">
          <span class="chip" style="background:var(--papel);color:var(--tinta);text-decoration:line-through;text-decoration-color:var(--acento);text-decoration-thickness:5px">NOS VEMOS OBLIGADOS</span>
          <span class="chip" style="background:var(--papel);color:var(--tinta);text-decoration:line-through;text-decoration-color:var(--acento);text-decoration-thickness:5px">DISCULPE LAS MOLESTIAS</span></div>`);
    },
    update(el, t) {
      A.pop(el.querySelector('#letra'), t, .05);
      A.in(el.querySelector('#nombre'), t, .35);
      A.in(el.querySelector('#preg'), t, .55);
      const fr = frasesDe(e)[1];
      const desde = fr.inicio - ini(e) - .1, hasta = Math.max(desde + 2, fr.fin - ini(e) - .3);
      const dst = el.querySelector('.actual');
      A.escribe(dst, parte.txt, t, desde, parte.txt.length / (hasta - desde), t < hasta + .6);
      if (parte.l === 'A' && t >= hasta) dst.innerHTML = resaltaA(parte.txt);
      const pr = el.querySelector('#prohib');
      if (pr) [...pr.children].forEach((c, k) => A.pop(c, t, W(e)('nada') - .2 + k * .5));
    },
  };
});

Object.assign(window.ESCENAS, {
// 9 · Antes / después: dos monitores
9: {
  build(el) {
    el.innerHTML = A.fondoDespacho() + mesa(80, 650, 1760) + A.monitor('antes', 800, 440, 'oscuro') + A.monitor('despues', 800, 440) + `
      <div class="abs" id="ok9" style="left:700px;top:600px"><span class="chip" style="background:var(--amarillo);color:var(--tinta);font-size:28px">✓ LISTO PARA ENVIAR HOY</span></div>`;
    const a = el.querySelector('#antes'), d = el.querySelector('#despues');
    a.style.left = '120px'; a.style.top = '110px'; d.style.left = '1000px'; d.style.top = '110px';
    a.querySelector('.pantalla').innerHTML = `<div class="silk" style="font-size:24px;font-weight:700;color:var(--gris)">ANTES · 1 LÍNEA</div>
      <div style="font-size:26px;margin:12px 0;color:var(--papel2)">«${PROMPT_POBRE}»</div>
      <div style="font-size:24px;line-height:1.3;color:var(--gris)">Estimado cliente: Esperamos que se encuentre bien. Le escribimos para informarle de algunos cambios en nuestras tarifas. Nos vemos obligados a actualizar los precios. Disculpe las molestias...</div>`;
    d.querySelector('.pantalla').innerHTML = `<div class="silk" style="font-size:24px;font-weight:700;color:var(--acento)">DESPUÉS · MÉTODO CLARO</div>
      <div style="font-size:24px;line-height:1.3;margin-top:12px"><b>Asunto:</b> Te contamos lo nuevo (y cómo mantener tu precio)<br><br>
      ¡Hola! Este año hemos estrenado <span class="hl">ondas de choque</span> y abrimos también los <span class="hl">sábados</span>.
      Desde marzo la sesión pasa a 45 €, pero si compras tu <span class="hl">bono de 10 sesiones</span> antes, te lo quedas al precio de siempre...</div>`;
  },
  update(el, t) {
    const w = W(9);
    A.in(el.querySelector('#antes'), t, w('izquierda') - .3);
    A.in(el.querySelector('#despues'), t, w('derecha') - .3);
    A.pop(el.querySelector('#ok9'), t, w('segundo') - .2);
  },
},
// 10 · La entrevista inversa
10: {
  build(el) {
    el.innerHTML = A.fondoDespacho() + mesa(320, 650, 1280) + A.monitor('mon10', 1080, 500) +
      `<div class="abs" id="azu10" style="left:1500px;top:522px"></div>`;
    const m = el.querySelector('#mon10'); m.style.left = '360px'; m.style.top = '64px';
    m.querySelector('.pantalla').innerHTML = `
      <div class="silk" style="font-size:24px;font-weight:700;color:var(--acento)">★ TRUCO: LA ENTREVISTA</div>
      <div style="display:flex;justify-content:flex-end;margin-top:14px"><div id="p10" style="background:var(--tinta);color:var(--papel);padding:14px 18px;font-size:28px;line-height:1.3;max-width:900px"></div></div>
      <div class="silk" id="q10" style="font-size:20px;color:var(--gris);margin-top:16px">IA</div>
      <div id="r10" style="background:#fff;border:4px solid var(--papel2);padding:14px 18px;font-size:30px;line-height:1.3;width:820px"></div>`;
  },
  update(el, t) {
    const w = W(10);
    el.querySelector('#azu10').innerHTML = azu(t);
    const pr = 'Quiero subir precios en mi clínica. No tengo claro cómo enfocarlo. Hazme una entrevista: pregúntame una cosa cada vez, máximo 8 preguntas, y luego proponme un plan.';
    const a = w('quiero') - .1, b = w('ia') - .4;
    A.escribe(el.querySelector('#p10'), pr, t, a, pr.length / Math.max(2, b - a), t < b + .3);
    el.querySelector('#q10').style.visibility = t >= b ? 'visible' : 'hidden';
    el.querySelector('#r10').style.visibility = t >= b ? 'visible' : 'hidden';
    A.escribe(el.querySelector('#r10'), 'Perfecto, vamos paso a paso. Pregunta 1 de 8: ¿cuántos pacientes atiendes al mes y cuántos vienen con bono?', t, b + .2, 34, false);
  },
},
// 11 · Resumen y recompensa
11: {
  build(el) {
    el.innerHTML = A.fondoAzotea() + `
      <div class="abs" id="res11" style="left:0;right:0;top:170px;display:flex;justify-content:center;gap:26px">
        ${PARTES.map(p => `<div class="caja" style="width:300px;padding:20px 10px;text-align:center"><div class="silk" style="font-size:120px;font-weight:700;color:var(--acento);line-height:1">${p.l}</div>
          <div class="silk" style="font-size:26px;font-weight:700">${p.nombre}</div></div>`).join('')}
      </div>
      <div class="abs" id="cofre11" style="left:300px;top:380px">${sprite(SPR.cofre, 20)}</div>
      <div class="abs" id="libro11" style="left:400px;top:150px">${sprite(SPR.libro, 20)}</div>
      <div class="abs" id="est11" style="left:0;top:0"></div>
      <div class="abs caja" id="premio11" style="left:820px;top:140px;width:1000px;padding:26px 34px">
        <div class="silk" style="font-size:26px;font-weight:700;color:var(--acento)">★ ¡HAS CONSEGUIDO!</div>
        <div style="font-size:56px;line-height:1.1;margin-top:10px">El método CLARO es el capítulo 4 de «Dominar Claude»</div>
        <div style="margin-top:22px"><span class="chip" style="background:var(--amarillo);color:var(--tinta);font-size:24px;white-space:nowrap">CAPÍTULO 1 GRATIS · LINK EN LA DESCRIPCIÓN</span></div></div>
      <div class="abs caja-osc" id="prox11" style="left:820px;top:520px;width:1000px;padding:18px 30px">
        <div class="silk" style="font-size:22px;font-weight:700;color:var(--amarillo)">PRÓXIMA MISIÓN ▶</div>
        <div style="font-size:40px;margin-top:6px">Configura Claude con los datos de tu negocio</div></div>`;
    el.querySelector('#est11').innerHTML = [[360, 120], [700, 200], [330, 330], [690, 380]].map(([x, y]) =>
      `<div class="abs estrella" style="left:${x}px;top:${y}px">${sprite(SPR.estrella, 8)}</div>`).join('');
  },
  update(el, t) {
    const w = W(11), tl = w('esto') - .3;
    [...el.querySelector('#res11').children].forEach((c, i) => A.pop(c, t, .1 + i * .25));
    el.querySelector('#res11').style.display = t >= tl ? 'none' : 'flex';
    A.in(el.querySelector('#cofre11'), t, tl, .3);
    // el libro sale del cofre a saltos
    const lb = el.querySelector('#libro11'), k = A.paso(A.p(t, tl + .5, .8), 6);
    lb.style.visibility = t >= tl + .5 ? 'visible' : 'hidden';
    lb.style.top = A.snap(380 - k * 230) + 'px';
    [...el.querySelectorAll('.estrella')].forEach((s, i) => s.style.visibility = t >= tl + 1.3 && Math.floor(t * 3 + i) % 2 ? 'visible' : 'hidden');
    A.in(el.querySelector('#premio11'), t, tl + .9);
    A.in(el.querySelector('#prox11'), t, w('próximo', 2) - .3);
  },
},
});
})();
