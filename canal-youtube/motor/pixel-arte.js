// Paleta, sprites y fondos pixel del canal (los usan pixel.html y marca/marca-pixel.html)
// ---------- paleta y sprites ----------
var PAL = {K:'#1D1A17',k:'#2B2622',d:'#3A322B',D:'#4A4038',W:'#F2EEE6',w:'#D9D0C2',g:'#8A837B',R:'#D9532B',r:'#A63A1C',
  Y:'#FFC24B',y:'#C98F1E',B:'#1230E6',b:'#0B1C8C',L:'#5B74FF',G:'#5E9B62',v:'#3B6B40',S:'#E8B48A',s:'#C98B62',H:'#5A3A22',h:'#3E2716',
  M:'#7A4A2A',m:'#5A341C'};
// sprite: filas de texto, cada letra un color de PAL; '.' transparente
function sprite(filas, px = 8, extra = '') {
  const h = filas.length, w = Math.max(...filas.map(f => f.length));
  let r = '';
  filas.forEach((f, y) => {
    let x = 0;
    while (x < f.length) {
      const c = f[x]; let n = 1;
      while (x + n < f.length && f[x + n] === c) n++;
      if (c !== '.' && c !== ' ') r += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${PAL[c]}"/>`;
      x += n;
    }
  });
  return `<svg width="${w * px}" height="${h * px}" viewBox="0 0 ${w} ${h}" ${extra}>${r}</svg>`;
}
var SPR = {
  // Azu: la mascota, un azulejo de Castellón con ojos
  azu: ['................','.KKKKKKKKKKKKKK.','.KWWBWWWWWWBWWK.','.KWBYBWWWWBYBWK.','.KWWBWWWWWWBWWK.','.KWWWWWWWWWWWWK.',
        '.KWWKKWWWWKKWWK.','.KWWKWWWWWKWWWK.','.KWWWWWWWWWWWWK.','.KWRRWWWWWWRRWK.','.KWWWWKKKKWWWWK.','.KWWBWWWWWWBWWK.',
        '.KWBYBWWWWBYBWK.','.KWWBWWWWWWBWWK.','.KKKKKKKKKKKKKK.','...KK......KK...'],
  azu2:['................','................','.KKKKKKKKKKKKKK.','.KWWBWWWWWWBWWK.','.KWBYBWWWWBYBWK.','.KWWBWWWWWWBWWK.',
        '.KWWWWWWWWWWWWK.','.KWWKKWWWWKKWWK.','.KWWKWWWWWKWWWK.','.KWRRWWWWWWRRWK.','.KWWWWKKKKWWWWK.','.KWWBWWWWWWBWWK.',
        '.KWBYBWWWWBYBWK.','.KWWBWWWWWWBWWK.','.KKKKKKKKKKKKKK.','..KKK......KKK..'],
  // monograma «Ca» del retrato
  ca:  ['..........','..WWW.....','.WW.W.....','.W........','.W....KKK.','.W...K..K.','.WW.WK..K.','..WWW.KKKK','..........'],
  // becario genérico
  becario: ['....hhhhh...','...hHHHHHh..','...hHSSSSh..','...hSKSSKS..','....SSSSSS..','....SSssSS..','.....SSSS...',
        '...YYYYYYYY.','..YYYYRRYYYY','..YYYYRRYYYY','..SYYYRRYYYS','..SYYYYYYYYS','...YYYYYYYY.','...BBBBBBBB.','...BBB..BBB.',
        '...BBB..BBB.','...KKK..KKK.'],
  planta: ['...G.G..','..GvGvG.','.GvGGvGG','..GGvGG.','...vGv..','.RRRRRR.','..RrrRr.','..RRRRR.','...rrr..'],
  libro: ['KKKKKKKKKK','KBBBBBBBBK','KBWWWWWWBK','KBBBBBBBBK','KBBYYYYBBK','KBBBBBBBBK','KBBBBBBBBK','KBBBBBBBBK','KBBBBBBBBK',
          'KBWWWWWWBK','KBBBBBBBBK','KKKKKKKKKK'],
  cofre: ['..KKKKKKKKKKKK..','.KMMMMMMMMMMMMK.','KMMmmmmmmmmmmMMK','KMMMMMMMMMMMMMMK','KYYYYYYKKYYYYYYK','KMMMMMMKYKMMMMMK',
          'KMMMMMMKKKMMMMMK','KMmmmmmmmmmmmmMK','KMMMMMMMMMMMMMMK','KKKKKKKKKKKKKKKK'],
  estrella: ['...Y...','...Y...','.YYYYY.','YYYWYYY','.YYYYY.','.YY.YY.','Y.....Y'],
};
// ---------- fondos ----------
// despacho de noche: pared de ladrillo oscuro, ventana con ciudad, estantería con libros de colores de marca, suelo de madera
function fondoDespacho() {
  const W = 240, H = 135; let r = '';
  r += `<rect width="${W}" height="${H}" fill="#2B2622"/>`;
  for (let y = 0; y < 100; y += 6) for (let x = (y / 6) % 2 ? -6 : 0; x < W; x += 12)
    r += `<rect x="${x}" y="${y}" width="11" height="5" fill="#332B25"/>`;
  r += `<rect y="100" width="${W}" height="35" fill="#5A341C"/>`;
  for (let x = 0; x < W; x += 20) r += `<rect x="${x}" y="100" width="1" height="35" fill="#4A2A16"/>`;
  r += `<rect y="100" width="${W}" height="2" fill="#7A4A2A"/>`;
  // ventana
  r += `<rect x="20" y="16" width="56" height="44" fill="#1D1A17"/><rect x="23" y="19" width="50" height="38" fill="#0B1C8C"/>`;
  [[24,40,8,17],[33,34,7,23],[41,44,9,13],[51,30,8,27],[60,38,12,19]].forEach(([x,y,w,h])=>{
    r += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1D1A17"/>`;
    for (let yy = y + 2; yy < y + h - 1; yy += 4) for (let xx = x + 1; xx < x + w - 1; xx += 3)
      if ((xx * 7 + yy * 3) % 5 < 2) r += `<rect x="${xx}" y="${yy}" width="1" height="2" fill="#FFC24B"/>`;
  });
  r += `<rect x="62" y="22" width="4" height="4" fill="#F2EEE6"/><rect x="47" y="16" width="2" height="44" fill="#1D1A17"/><rect x="20" y="37" width="56" height="2" fill="#1D1A17"/>`;
  // estantería
  r += `<rect x="176" y="10" width="52" height="90" fill="#5A341C"/><rect x="178" y="12" width="48" height="86" fill="#3E2716"/>`;
  const cols = ['#D9532B','#FFC24B','#1230E6','#F2EEE6','#5E9B62','#A63A1C','#5B74FF','#C98F1E'];
  [12, 34, 56, 78].forEach((y, i) => {
    let x = 180; let k = i * 3;
    while (x < 222) { const w = 3 + (k * 5) % 3, h = 14 + (k * 7) % 6; r += `<rect x="${x}" y="${y + 20 - h}" width="${w}" height="${h}" fill="${cols[k % 8]}"/>`; x += w + 1; k++; }
    r += `<rect x="176" y="${y + 20}" width="52" height="2" fill="#5A341C"/>`;
  });
  return `<svg width="1920" height="1080" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${r}</svg>`;
}
// cielo de atardecer con ciudad (para escenas de título)
function fondoAzotea() {
  const W = 240, H = 135; let r = '';
  const cielo = ['#0B1C8C','#2A2C9C','#5A3690','#8A3E7A','#B5485E','#D9532B','#F08A3C','#FFC24B'];
  cielo.forEach((c, i) => r += `<rect y="${i * 12}" width="${W}" height="12" fill="${c}"/>`);
  r += `<rect x="180" y="62" width="18" height="18" fill="#FFE7A3"/>`;
  let x = 0, k = 0;
  while (x < W) { const w = 10 + (k * 13) % 14, h = 22 + (k * 17) % 30;
    r += `<rect x="${x}" y="${100 - h}" width="${w}" height="${h + 40}" fill="#1D1A17"/>`;
    for (let yy = 102 - h; yy < 98; yy += 4) for (let xx = x + 2; xx < x + w - 2; xx += 3) if ((xx * 3 + yy * 5 + k) % 7 < 2) r += `<rect x="${xx}" y="${yy}" width="1" height="2" fill="#FFC24B"/>`;
    x += w + 1; k++; }
  r += `<rect y="100" width="${W}" height="35" fill="#2B2622"/><rect y="100" width="${W}" height="2" fill="#4A4038"/>`;
  return `<svg width="1920" height="1080" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${r}</svg>`;
}
// monitor pixel con pantalla HTML dentro
function monitor(id, w, h, tema = 'claro') {
  return `<div id="${id}" class="abs" style="width:${w}px;height:${h + 96}px">
    <div style="width:${w}px;height:${h}px;background:var(--tinta);padding:16px;box-shadow:8px 8px 0 rgba(0,0,0,.45)">
      <div class="pantalla" style="width:100%;height:100%;background:${tema === 'claro' ? 'var(--papel)' : 'var(--tinta2)'};color:${tema === 'claro' ? 'var(--tinta)' : 'var(--papel)'};
        overflow:hidden;padding:20px 24px;position:relative"></div></div>
    <div style="width:64px;height:40px;background:var(--tinta3);margin:0 auto"></div>
    <div style="width:${Math.round(w * .4)}px;height:16px;background:var(--tinta);margin:0 auto"></div></div>`;
}

