// Arte pixel del canal: paleta de marca, sprites y fondos (todo dibujado en código, rejilla de 8 px).
import React from "react";

export const C = {
  tinta: "#1D1A17", tinta2: "#2B2622", tinta3: "#3A322B", tinta4: "#4A4038",
  papel: "#F2EEE6", papel2: "#D9D0C2", gris: "#8A837B",
  acento: "#D9532B", acento2: "#A63A1C", amarillo: "#FFC24B", amarillo2: "#C98F1E", crema: "#FFE7A3",
  azul: "#1230E6", azul2: "#0B1C8C", azul3: "#5B74FF", verde: "#5E9B62", verde2: "#3B6B40",
};

const PAL: Record<string, string> = {
  K: C.tinta, k: C.tinta2, d: C.tinta3, D: C.tinta4, W: C.papel, w: C.papel2, g: C.gris, R: C.acento, r: C.acento2,
  Y: C.amarillo, y: C.amarillo2, B: C.azul, b: C.azul2, L: C.azul3, G: C.verde, v: C.verde2,
  M: "#7A4A2A", m: "#5A341C", h: "#3E2716", c: C.crema,
};

// Un sprite es una lista de filas; cada letra es un color de PAL y «.» es transparente.
export const Sprite: React.FC<{ filas: string[]; px?: number; style?: React.CSSProperties }> = ({ filas, px = 8, style }) => {
  const w = Math.max(...filas.map((f) => f.length));
  const rects: React.ReactNode[] = [];
  filas.forEach((f, y) => {
    let x = 0;
    while (x < f.length) {
      const ch = f[x];
      let n = 1;
      while (x + n < f.length && f[x + n] === ch) n++;
      if (ch !== "." && ch !== " ") rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={n} height={1} fill={PAL[ch]} />);
      x += n;
    }
  });
  return (
    <svg width={w * px} height={filas.length * px} viewBox={`0 0 ${w} ${filas.length}`} shapeRendering="crispEdges" style={{ display: "block", ...style }}>
      {rects}
    </svg>
  );
};

const cuerpo = (ojos: string[], boca: string[]) => [
  ".KKKKKKKKKKKKKK.", ".KWWBWWWWWWBWWK.", ".KWBYBWWWWBYBWK.", ".KWWBWWWWWWBWWK.", ".KWWWWWWWWWWWWK.",
  ...ojos, ".KWWWWWWWWWWWWK.", ...boca, ".KWWBWWWWWWBWWK.", ".KWBYBWWWWBYBWK.", ".KWWBWWWWWWBWWK.", ".KKKKKKKKKKKKKK.",
];
// Azu, la mascota: un azulejo de Castellón con ojos
export const SPR = {
  azu: [...cuerpo([".KWWKKWWWWKKWWK.", ".KWWKWWWWWKWWWK."], [".KWRRWWWWWWRRWK.", ".KWWWWKKKKWWWWK."]), "...KK......KK..."],
  azuFeliz: [...cuerpo([".KWWKKWWWWKKWWK.", ".KWWKKWWWWKKWWK."], [".KWRRKWWWWKRRWK.", ".KWWWWKKKKWWWWK."]), "...KK......KK..."],
  azuTriste: [...cuerpo([".KWWWWWWWWWWWWK.", ".KWKKKWWWWKKKWK."], [".KWWWWKKKKWWWWK.", ".KWWWKWWWWKWWWK."]), "...KK......KK..."],
  azuSalto: [...cuerpo([".KWWKKWWWWKKWWK.", ".KWWKKWWWWKKWWK."], [".KWRRWKKKKWRRWK.", ".KWWWWKKKKWWWWK."]), "..KK........KK.."],
  ca: ["..........", "..WWW.....", ".WW.W.....", ".W........", ".W....KKK.", ".W...K..K.", ".WW.WK..K.", "..WWW.KKKK", ".........."],
  libro: ["KKKKKKKKKK", "KBBBBBBBBK", "KBWWWWWWBK", "KBBBBBBBBK", "KBBYYYYBBK", "KBBBBBBBBK", "KBBBBBBBBK", "KBBBBBBBBK", "KBBBBBBBBK", "KBWWWWWWBK", "KBBBBBBBBK", "KKKKKKKKKK"],
  cofre: ["..KKKKKKKKKKKK..", ".KMMMMMMMMMMMMK.", "KMMmmmmmmmmmmMMK", "KMMMMMMMMMMMMMMK", "KYYYYYYKKYYYYYYK", "KMMMMMMKYKMMMMMK", "KMMMMMMKKKMMMMMK", "KMmmmmmmmmmmmmMK", "KMMMMMMMMMMMMMMK", "KKKKKKKKKKKKKKKK"],
  cofreAbierto: ["KKKKKKKKKKKKKKKK", "KmmmmmmmmmmmmmmK", "KhhhhhhhhhhhhhhK", "KYYYYYYYYYYYYYYK", "KMMMMMMKKMMMMMMK", "KMMMMMMKYKMMMMMK", "KMMMMMMKKKMMMMMK", "KMmmmmmmmmmmmmMK", "KMMMMMMMMMMMMMMK", "KKKKKKKKKKKKKKKK"],
  estrella: ["...Y...", "...Y...", ".YYYYY.", "YYYWYYY", ".YYYYY.", ".YY.YY.", "Y.....Y"],
  moneda: ["..KKKK..", ".KYYYYK.", "KYYWYYyK", "KYWYYYyK", "KYYYYYyK", "KYYYYyyK", ".KyyyyK.", "..KKKK.."],
  marcador: ["KKKKKKKK", "KRRRRRRK", "KRRRRRRK", "KRRWRRRK", "KRRRRRRK", "KRRRRRRK", "KRRKKRRK", "KRK..KRK", "KK....KK"],
  planta: ["...G.G..", "..GvGvG.", ".GvGGvGG", "..GGvGG.", "...vGv..", ".RRRRRR.", "..RrrRr.", "..RRRRR.", "...rrr.."],
};

// ---------- fondos (rejilla de 135×240 celdas de 8 px = 1080×1920) ----------
const W = 135, H = 240;
const Lienzo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);

const ventanasCiudad = (x: number, y: number, w: number, h: number, semilla: number) => {
  const out: React.ReactNode[] = [];
  for (let yy = y + 2; yy < y + h - 1; yy += 4)
    for (let xx = x + 1; xx < x + w - 1; xx += 3)
      if ((xx * 7 + yy * 3 + semilla) % 5 < 2) out.push(<rect key={`${xx}-${yy}`} x={xx} y={yy} width={1} height={2} fill={C.amarillo} />);
  return out;
};

export const FondoDespacho: React.FC<{ luz?: number }> = ({ luz = 0 }) => {
  const ladrillos: React.ReactNode[] = [];
  for (let y = 0; y < 170; y += 6)
    for (let x = (y / 6) % 2 ? -6 : 0; x < W; x += 12) ladrillos.push(<rect key={`${x}-${y}`} x={x} y={y} width={11} height={5} fill="#332B25" />);
  const libros: React.ReactNode[] = [];
  const cols = [C.acento, C.amarillo, C.azul, C.papel, C.verde, C.acento2, C.azul3, C.amarillo2];
  [24, 46, 68, 90, 112].forEach((y, i) => {
    let x = 94, k = i * 3;
    while (x < 128) {
      const w = 3 + ((k * 5) % 3), h = 14 + ((k * 7) % 6);
      libros.push(<rect key={`${x}-${y}`} x={x} y={y + 20 - h} width={w} height={h} fill={cols[k % 8]} />);
      x += w + 1; k++;
    }
    libros.push(<rect key={`b${y}`} x={90} y={y + 20} width={42} height={2} fill="#5A341C" />);
  });
  const edificios: [number, number, number, number][] = [[12, 50, 8, 26], [21, 44, 7, 32], [29, 56, 9, 20], [39, 40, 8, 36], [48, 52, 12, 24]];
  return (
    <Lienzo>
      <rect width={W} height={H} fill={C.tinta2} />
      {ladrillos}
      <rect y={170} width={W} height={70} fill="#5A341C" />
      {[0, 20, 40, 60, 80, 100, 120].map((x) => <rect key={x} x={x} y={170} width={1} height={70} fill="#4A2A16" />)}
      <rect y={170} width={W} height={2} fill="#7A4A2A" />
      {/* ventana */}
      <rect x={8} y={20} width={56} height={60} fill={C.tinta} />
      <rect x={11} y={23} width={50} height={54} fill={C.azul2} />
      {edificios.map(([x, y, w, h], i) => (
        <g key={i}><rect x={x} y={y} width={w} height={h} fill={C.tinta} />{ventanasCiudad(x, y, w, h, i)}</g>
      ))}
      <rect x={48} y={28} width={4} height={4} fill={C.papel} />
      <rect x={35} y={20} width={2} height={60} fill={C.tinta} />
      <rect x={8} y={49} width={56} height={2} fill={C.tinta} />
      {/* estantería */}
      <rect x={90} y={20} width={42} height={118} fill="#5A341C" />
      <rect x={92} y={22} width={38} height={114} fill="#3E2716" />
      {libros}
      {/* luz de la lámpara */}
      <rect width={W} height={H} fill={C.amarillo} opacity={luz} />
    </Lienzo>
  );
};

export const FondoAzotea: React.FC<{ noche?: boolean }> = ({ noche = false }) => {
  const cielo = noche
    ? ["#0B1C8C", "#0E2096", "#1A2A9E", "#24309A", "#2A2C9C", "#3A3494", "#4A3890", "#5A3690"]
    : ["#0B1C8C", "#2A2C9C", "#5A3690", "#8A3E7A", "#B5485E", "#D9532B", "#F08A3C", "#FFC24B"];
  const edif: React.ReactNode[] = [];
  let x = 0, k = 0;
  while (x < W) {
    const w = 10 + ((k * 13) % 14), h = 30 + ((k * 17) % 40);
    edif.push(<g key={k}><rect x={x} y={190 - h} width={w} height={h + 50} fill={C.tinta} />{ventanasCiudad(x, 192 - h, w, h - 4, k)}</g>);
    x += w + 1; k++;
  }
  return (
    <Lienzo>
      {cielo.map((c, i) => <rect key={i} y={i * 22} width={W} height={22} fill={c} />)}
      {noche
        ? [[20, 20], [60, 34], [100, 14], [118, 60], [40, 70], [80, 90]].map(([sx, sy], i) => <rect key={i} x={sx} y={sy} width={1} height={1} fill={C.papel} />)
        : <rect x={96} y={120} width={20} height={20} fill={C.crema} />}
      {edif}
      <rect y={190} width={W} height={50} fill={C.tinta2} />
      <rect y={190} width={W} height={2} fill={C.tinta4} />
    </Lienzo>
  );
};

// Rayos de luz que giran a saltos (detrás de objetos importantes)
export const Rayos: React.FC<{ t: number; size?: number; color?: string; opacidad?: number }> = ({ t, size = 900, color = C.amarillo, opacidad = 0.35 }) => {
  const ang = Math.floor(t * 6) * 3; // gira a saltos
  const n = 12;
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" shapeRendering="crispEdges" style={{ position: "absolute", left: -size / 2, top: -size / 2, rotate: `${ang}deg`, opacity: opacidad }}>
      {Array.from({ length: n }).map((_, i) => {
        const a1 = ((i * 360) / n) * (Math.PI / 180), a2 = a1 + (Math.PI / n);
        return <polygon key={i} points={`0,0 ${50 * Math.cos(a1)},${50 * Math.sin(a1)} ${50 * Math.cos(a2)},${50 * Math.sin(a2)}`} fill={color} />;
      })}
    </svg>
  );
};
