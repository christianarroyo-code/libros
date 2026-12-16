// Escenas del vídeo 001 · método CLARO
// Cada animación se engancha a la palabra que la dispara (w('palabra')), así que se resincroniza sola con tu voz.
(() => {
const { A } = window;
const ini = e => LINEA.escenas.find(x => x.escena === e).inicio;
// tiempo (relativo a la escena) en que suena la n-ésima palabra que empieza por `pal`
const W = e => (pal, n = 1) => {
  let k = 0;
  for (const f of LINEA.frases.filter(f => f.escena === e))
    for (const w of f.palabras)
      if (w.p.toLowerCase().replace(/[^\wáéíóúüñ]/g, '').startsWith(pal.toLowerCase()) && ++k === n) return w.i - ini(e);
  console.warn('palabra no encontrada', e, pal); return 0;
};
const F = e => n => { const f = LINEA.frases.filter(f => f.escena === e)[n]; return f.inicio - ini(e); };

// ---------- piezas comunes ----------
const PROMPT_POBRE = 'Escríbeme un email para mis clientes.';
const RESP_GENERICA = 'Estimado cliente: Esperamos que se encuentre bien. Le escribimos para informarle de algunos cambios importantes en nuestros servicios. Nos vemos obligados a actualizar nuestras tarifas. Disculpe las molestias…';
const PARTES = [
  { l: 'C', nombre: 'Contexto', preg: '¿Quién eres y cuál es la situación?',
    txt: 'Tengo una clínica de fisioterapia en Castellón, con unos 300 pacientes habituales. Llevamos 3 años sin subir precios. Con los pacientes hablo de tú, cercano.' },
  { l: 'L', nombre: 'Logro', preg: '¿Qué quieres conseguir y para qué?',
    txt: 'Comunicar que la sesión pasa de 40 € a 45 € en marzo, y que se vaya el menor número posible de pacientes.' },
  { l: 'A', nombre: 'Aportaciones', preg: 'Los datos que solo tienes tú',
    txt: 'Este año: máquina de ondas de choque nueva, horario ampliado a los sábados. Los bonos de 10 sesiones comprados antes de marzo mantienen el precio antiguo.' },
  { l: 'R', nombre: 'Reglas', preg: 'Tono, extensión y lo que NO quieres',
    txt: 'Máximo 150 palabras. Nada de «nos vemos obligados». Sin pedir perdón cinco veces. Una sola llamada a la acción: comprar el bono antes de marzo.' },
  { l: 'O', nombre: 'Output', preg: 'El formato exacto que quieres recibir',
    txt: 'Dame 3 asuntos para elegir, el email completo y una versión de 2 líneas para WhatsApp.' },
];
// datos que se resaltan en amarillo dentro de la parte A
const resaltaA = s => A.esc(s)
  .replace('máquina de ondas de choque nueva', '<span class="marca-hl">máquina de ondas de choque nueva</span>')
  .replace('horario ampliado a los sábados', '<span class="marca-hl">horario ampliado a los sábados</span>')
  .replace('mantienen el precio antiguo', '<span class="marca-hl">mantienen el precio antiguo</span>');

// indicador C L A R O arriba a la derecha (escenas 4–8)
const pasos = document.getElementById('pasos');
pasos.innerHTML = PARTES.map(p => `<span>${p.l}</span>`).join('');
window.PASOS = t => {
  const visibles = t >= ini(4) && t < ini(10);
  pasos.style.display = visibles ? 'flex' : 'none';
  if (!visibles) return;
  [...pasos.children].forEach((s, i) => {
    const e = 4 + i, ent = t >= ini(e), sig = e < 8 ? t >= ini(e + 1) : t >= ini(9);
    s.className = sig ? 'hecho' : ent ? 'on' : '';
  });
};

window.ESCENAS = {
// 1 · Gancho: el prompt pobre y la respuesta genérica, con sello
1: {
  build(el) {
    el.innerHTML = `
      <div class="abs" style="left:300px;top:150px;width:1320px">
        <div class="quien" style="text-align:right">TÚ</div>
        <div style="display:flex;justify-content:flex-end"><div class="burbuja-yo mono" id="p1"></div></div>
        <div class="quien" style="margin-top:46px">IA</div>
        <div class="burbuja-ia serif" id="r1" style="font-size:40px;color:#6E675F;width:1100px"></div>
      </div>
      <div class="abs mono" id="sello1" style="left:1030px;top:520px;border:12px solid var(--acento);color:var(--acento);font-weight:700;
        font-size:110px;letter-spacing:8px;padding:6px 34px;border-radius:16px;background:rgba(242,238,230,.8)">GENÉRICO</div>
      <div class="abs serif" id="t1" style="left:0;right:0;top:330px;text-align:center;font-size:120px;line-height:1.05">
        El problema no es la IA.<br><em>Es cómo se lo pides.</em></div>`;
  },
  update(el, t) {
    const w = W(1);
    A.escribe(el.querySelector('#p1'), PROMPT_POBRE, t, .3, 24, t < 2.2);
    A.escribe(el.querySelector('#r1'), RESP_GENERICA, t, 2.2, 55, false);
    const s = el.querySelector('#sello1'), ps = A.p(t, w('cualquiera'), .35);
    s.style.opacity = ps; s.style.transform = `rotate(-12deg) scale(${2.2 - 1.2 * A.ease(ps)})`;
    // al decir «el problema…» se aparta el chat y entra la frase
    const tp = w('problema') - .2, k = A.ease(A.p(t, tp, .5));
    el.firstElementChild.style.opacity = 1 - k; s.style.opacity = Math.min(ps, 1 - k);
    A.in(el.querySelector('#t1'), t, tp + .2, .6);
    A.out(el.querySelector('#t1'), t, w('buena') - .3);
    if (t >= w('buena') - .3) {
      el.querySelector('#t1').innerHTML = 'Se arregla en <em>5 pasos</em>.';
      el.querySelector('#t1').style.opacity = A.ease(A.p(t, w('buena'), .5));
    }
  },
},
// 2 · Promesa: CLARO
2: {
  build(el) {
    el.innerHTML = `
      <div class="abs serif" id="tit2" style="left:0;right:0;top:170px;text-align:center;font-size:92px">De respuesta genérica a respuesta <em>útil</em></div>
      <div class="abs" id="claro" style="left:0;right:0;top:340px;display:flex;justify-content:center;gap:34px">
        ${PARTES.map(p => `<div style="text-align:center"><div class="serif" style="width:210px;height:250px;border-radius:30px;background:var(--blanco);
          box-shadow:0 26px 60px rgba(60,40,20,.14);font-size:230px;line-height:250px">${p.l}</div>
          <div class="mono" style="margin-top:22px;font-size:26px;letter-spacing:2px;color:var(--gris)">${p.nombre.toUpperCase()}</div></div>`).join('')}
      </div>
      <div class="abs" id="caso2" style="left:0;right:0;top:760px;text-align:center">
        <span class="chip" style="background:var(--resalte)">CASO REAL · CLÍNICA DE FISIOTERAPIA · SUBIR PRECIOS SIN PERDER PACIENTES</span></div>`;
  },
  update(el, t) {
    const w = W(2);
    A.in(el.querySelector('#tit2'), t, .1);
    [...el.querySelector('#claro').children].forEach((c, i) => A.in(c, t, w('claro') - .4 + i * .22, .5, 60, true));
    A.in(el.querySelector('#caso2'), t, w('clínica') - .2);
  },
},
// 3 · La prueba del becario brillante
3: {
  build(el) {
    el.innerHTML = `
      <div class="abs tarjeta" id="beca" style="left:200px;top:220px;width:640px;height:520px;padding:50px;text-align:center">
        <div class="chip" style="background:var(--tinta);color:var(--papel)">PRIMER DÍA</div>
        <div style="font-size:200px;line-height:1.3">🧑‍💼</div>
        <div class="serif" style="font-size:66px">Becario <em>brillante</em></div>
        <div class="mono" style="font-size:22px;color:var(--gris);margin-top:8px;letter-spacing:2px">NO SABE NADA DE TU NEGOCIO</div>
      </div>
      <div class="abs" id="nota" style="left:980px;top:240px;width:600px;background:#FFE7A3;padding:44px 46px;box-shadow:0 20px 40px rgba(60,40,20,.15);
        transform:rotate(2deg)"><div class="mono" style="font-size:22px;letter-spacing:2px;color:#8a6d1e;margin-bottom:16px">LO QUE LE DAS</div>
        <div class="serif" style="font-size:60px;line-height:1.1">«Escríbeme un email para mis clientes.»</div></div>
      <div class="abs serif" id="preg3" style="left:980px;top:620px;width:760px;font-size:64px;line-height:1.1">¿Podría hacerlo <em>bien</em><br>con solo esto?</div>
      <div class="abs" id="no3" style="left:980px;top:810px"><span class="chip" style="background:var(--acento);color:var(--blanco);font-size:34px">✗ LE FALTA CONTEXTO</span></div>`;
  },
  update(el, t) {
    const w = W(3);
    A.in(el.querySelector('#beca'), t, w('becario') - .3, .7, 40, true);
    A.in(el.querySelector('#nota'), t, w('imagina') - .2, .6);
    A.in(el.querySelector('#preg3'), t, w('podría') - .2);
    A.in(el.querySelector('#no3'), t, w('contexto') - .3, .5, 20, true);
  },
},
};

// 4–8 · Las cinco letras: letra grande a la izquierda y el prompt que se va construyendo a la derecha
PARTES.forEach((parte, i) => {
  const e = 4 + i;
  window.ESCENAS[e] = {
    build(el) {
      el.innerHTML = `
        <div class="abs" style="left:110px;top:200px;width:620px">
          <div class="serif" id="letra" style="font-size:420px;line-height:.85;color:var(--acento)">${parte.l}</div>
          <div class="serif" id="nombre" style="font-size:96px;margin-top:10px">${parte.nombre}</div>
          <div class="mono" id="preg" style="font-size:28px;color:var(--gris);margin-top:16px;line-height:1.4">${A.esc(parte.preg)}</div>
        </div>
        <div class="abs tarjeta" style="left:800px;top:150px;width:1010px;min-height:420px;padding:44px 52px 54px;overflow:hidden">
          <div class="mono" style="font-size:20px;letter-spacing:3px;color:var(--gris);margin-bottom:22px">TU PROMPT</div>
          ${PARTES.slice(0, i + 1).map((p, k) => `
            <div style="display:flex;gap:20px;margin-bottom:${k === i ? 0 : 16}px;opacity:${k === i ? 1 : .42}">
              <div class="serif" style="flex:0 0 46px;height:46px;border-radius:10px;background:${k === i ? 'var(--acento)' : 'var(--tinta)'};
                color:var(--blanco);font-size:34px;text-align:center;line-height:48px">${p.l}</div>
              <div class="${k === i ? 'actual' : ''}" style="font-size:${k === i ? 33 : 22}px;line-height:1.45;padding-top:${k === i ? 2 : 8}px">${k === i ? '' : (k === 2 ? resaltaA(p.txt) : A.esc(p.txt))}</div>
            </div>`).join('')}
        </div>`;
      if (parte.l === 'R') el.insertAdjacentHTML('beforeend', `
        <div class="abs" id="prohib" style="left:110px;top:780px;display:flex;flex-direction:column;gap:12px">
          <span class="chip" style="background:#fff;text-decoration:line-through;text-decoration-color:var(--acento);text-decoration-thickness:4px">«NOS VEMOS OBLIGADOS»</span>
          <span class="chip" style="background:#fff;text-decoration:line-through;text-decoration-color:var(--acento);text-decoration-thickness:4px">«DISCULPE LAS MOLESTIAS»</span></div>`);
    },
    update(el, t, dur) {
      A.in(el.querySelector('#letra'), t, .05, .6, 60, true);
      A.in(el.querySelector('#nombre'), t, .35);
      A.in(el.querySelector('#preg'), t, .6);
      // el texto de esta letra se escribe durante la frase que lo dicta (la segunda de la escena)
      const desde = F(e)(1) - .2, hasta = Math.max(desde + 2, (LINEA.frases.filter(f => f.escena === e)[1].fin - ini(e)) - .3);
      const cps = parte.txt.length / (hasta - desde);
      const dst = el.querySelector('.actual');
      A.escribe(dst, parte.txt, t, desde, cps, t < hasta + .5);
      if (parte.l === 'A' && t >= hasta) dst.innerHTML = resaltaA(parte.txt);
      const pr = el.querySelector('#prohib');
      if (pr) [...pr.children].forEach((c, k) => A.in(c, t, W(e)('nada') - .3 + k * .4, .4));
    },
  };
});

Object.assign(window.ESCENAS, {
// 9 · Antes / después
9: {
  build(el) {
    const col = (tit, color, prompt, resp, id) => `
      <div class="abs" id="${id}" style="top:150px;width:800px;${id === 'antes' ? 'left:110px' : 'right:110px'}">
        <div class="chip" style="background:${color};color:var(--blanco)">${tit}</div>
        <div class="burbuja-yo mono" style="font-size:22px;margin:24px 0 20px;${id === 'antes' ? '' : 'font-size:17px;line-height:1.4'}">${prompt}</div>
        <div class="burbuja-ia" style="font-size:24px;line-height:1.5;${id === 'antes' ? 'color:#8C857C' : ''}">${resp}</div>
      </div>`;
    el.innerHTML = col('ANTES · 1 LÍNEA', '#8A837B', PROMPT_POBRE,
        'Estimado cliente:<br>Esperamos que se encuentre bien. Le escribimos para informarle de algunos cambios en nuestras tarifas. Nos vemos obligados a actualizar los precios. Disculpe las molestias…', 'antes') +
      col('DESPUÉS · MÉTODO CLARO', 'var(--acento)', PARTES.map(p => p.l + ' · ' + A.esc(p.txt)).join('<br>'),
        '<b>Asunto:</b> Te contamos lo nuevo (y cómo mantener tu precio)<br>¡Hola! Este año hemos estrenado <span class="marca-hl">ondas de choque</span> y abrimos también los <span class="marca-hl">sábados</span>. Desde marzo la sesión pasa a 45 €, pero si compras tu <span class="marca-hl">bono de 10 sesiones</span> antes, te lo quedas al precio de siempre…', 'despues') +
      `<div class="abs" id="ok9" style="right:110px;top:880px"><span class="chip" style="background:var(--resalte);font-size:28px">✓ LISTO PARA ENVIAR HOY · +2 MIN AL PEDIRLO</span></div>`;
  },
  update(el, t) {
    const w = W(9);
    A.in(el.querySelector('#antes'), t, w('izquierda') - .3, .6);
    A.in(el.querySelector('#despues'), t, w('derecha') - .3, .6);
    A.in(el.querySelector('#ok9'), t, w('segundo') - .2, .5, 20, true);
  },
},
// 10 · La entrevista inversa
10: {
  build(el) {
    el.innerHTML = `
      <div class="abs serif" id="tit10" style="left:110px;top:150px;font-size:84px">El truco de la <em>entrevista</em></div>
      <div class="abs" style="left:240px;top:330px;width:1440px">
        <div style="display:flex;justify-content:flex-end"><div class="burbuja-yo mono" id="p10" style="font-size:27px;max-width:1150px"></div></div>
        <div class="quien" style="margin-top:34px" id="q10">IA</div>
        <div class="burbuja-ia" id="r10" style="font-size:32px;width:1000px"></div>
      </div>`;
  },
  update(el, t) {
    const w = W(10);
    A.in(el.querySelector('#tit10'), t, .1);
    const pr = 'Quiero subir precios en mi clínica. No tengo claro cómo enfocarlo. Hazme una entrevista: pregúntame una cosa cada vez, máximo 8 preguntas, y luego proponme un plan.';
    const a = w('quiero') - .1, b = w('ia') - .4;
    A.escribe(el.querySelector('#p10'), pr, t, a, pr.length / Math.max(2, b - a), t < b + .3);
    const q = el.querySelector('#q10'); q.style.opacity = A.p(t, b, .3);
    A.escribe(el.querySelector('#r10'), 'Perfecto, vamos paso a paso. Pregunta 1 de 8: ¿cuántos pacientes atiendes al mes y cuántos vienen con bono?', t, b + .2, 34, false);
  },
},
// 11 · Resumen y cierre
11: {
  build(el) {
    el.innerHTML = `
      <div class="abs" id="res11" style="left:0;right:0;top:250px;display:flex;justify-content:center;gap:26px">
        ${PARTES.map(p => `<div class="tarjeta" style="width:300px;padding:34px 20px;text-align:center"><div class="serif" style="font-size:140px;line-height:1;color:var(--acento)">${p.l}</div>
          <div class="serif" style="font-size:44px">${p.nombre}</div></div>`).join('')}
      </div>
      <div class="abs" id="libro11" style="left:0;right:0;top:170px;display:flex;justify-content:center;align-items:center;gap:80px">
        <div style="width:380px;height:540px;background:#1230E6;border-radius:8px 18px 18px 8px;box-shadow:0 40px 80px rgba(18,48,230,.25);
          color:#fff;padding:46px 38px;display:flex;flex-direction:column;justify-content:space-between;transform:rotate(-4deg)">
          <div class="mono" style="font-size:20px;letter-spacing:4px">GUÍA DEFINITIVA</div>
          <div style="font-family:Manrope;font-weight:800;font-size:62px;line-height:.95;letter-spacing:-2px">DOMINAR<br>CLAUDE</div>
          <div class="mono" style="font-size:20px;letter-spacing:3px">CHRIS ARROYO</div></div>
        <div style="width:760px">
          <div class="serif" style="font-size:80px;line-height:1.05">El método CLARO es el <em>capítulo 4</em>.</div>
          <div style="margin-top:34px"><span class="chip" style="background:var(--resalte);font-size:26px;white-space:nowrap">🎁 CAPÍTULO 1 GRATIS · LINK EN LA DESCRIPCIÓN</span></div>
          <div class="mono" id="prox11" style="margin-top:56px;font-size:26px;color:var(--gris);letter-spacing:2px;line-height:1.5">PRÓXIMO VÍDEO ▸<br>
            <span class="serif" style="font-size:52px;color:var(--tinta);letter-spacing:0">Configura Claude con los datos de tu negocio</span></div>
        </div>
      </div>`;
  },
  update(el, t) {
    const w = W(11);
    [...el.querySelector('#res11').children].forEach((c, i) => A.in(c, t, .1 + i * .25, .5, 50, true));
    const tl = w('esto') - .3;
    if (t >= tl) A.out(el.querySelector('#res11'), t, tl);
    A.in(el.querySelector('#libro11'), t, tl + .3, .7);
    A.in(el.querySelector('#prox11'), t, w('próximo') - .3);
  },
},
});
})();
