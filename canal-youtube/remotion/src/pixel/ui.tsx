// Piezas de interfaz pixel y utilidades de tiempo (todo se mueve «a saltos», como en un juego).
import React from "react";
import { Img, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Sprite, SPR } from "./arte";

export type Palabra = { p: string; i: number; f: number };
export type Frase = { escena: number; texto: string; inicio: number; fin: number; palabras: Palabra[] };
export type Linea = { duracion: number; escenas: { escena: number; inicio: number; fin: number }[]; frases: Frase[] };

export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const prog = (t: number, at: number, d = 0.4) => clamp((t - at) / d);
export const paso = (x: number, n = 4) => Math.round(clamp(x) * n) / n;
export const snap = (v: number) => Math.round(v / 8) * 8;
export const parpadeo = (t: number, hz = 2) => Math.floor(t * hz) % 2 === 0;

// tiempo (relativo a la escena) en que suena la n-ésima palabra que empieza por `pal`
export const palabra = (linea: Linea, escena: number, pal: string, n = 1) => {
  const ini = linea.escenas.find((e) => e.escena === escena)!.inicio;
  let k = 0;
  for (const f of linea.frases.filter((f) => f.escena === escena))
    for (const w of f.palabras)
      if (w.p.toLowerCase().replace(/[^\wáéíóúüñ]/g, "").startsWith(pal.toLowerCase()) && ++k === n) return w.i - ini;
  return 0;
};

export const fuente = { pixel: "Pixelify", silk: "Silk" };

export const Caja: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; oscura?: boolean }> = ({ children, style, oscura }) => (
  <div
    style={{
      background: oscura ? C.tinta2 : C.papel, color: oscura ? C.papel : C.tinta,
      border: `10px solid ${oscura ? C.papel : C.tinta}`,
      boxShadow: `inset 0 0 0 8px ${oscura ? C.tinta3 : C.papel2}, 12px 12px 0 ${C.tinta}`,
      fontFamily: fuente.pixel, ...style,
    }}
  >
    {children}
  </div>
);

export const Chip: React.FC<{ children: React.ReactNode; fondo?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, fondo = C.amarillo, color = C.tinta, size = 34, style }) => (
  <span style={{ display: "inline-block", fontFamily: fuente.silk, fontWeight: 700, fontSize: size, letterSpacing: 2, padding: "10px 20px", background: fondo, color, border: `8px solid ${C.tinta}`, boxShadow: `8px 8px 0 ${C.tinta}`, whiteSpace: "nowrap", ...style }}>
    {children}
  </span>
);

// Aparición a saltos: cae desde arriba o hace «pop»
export const aparece = (t: number, at: number, d = 0.35, dy = 64): React.CSSProperties => ({
  visibility: t >= at ? "visible" : "hidden",
  translate: `0px ${snap((1 - paso(prog(t, at, d), 4)) * -dy)}px`,
});
export const pop = (t: number, at: number): React.CSSProperties => {
  const p = prog(t, at, 0.3);
  return { visibility: t >= at ? "visible" : "hidden", scale: p < 0.34 ? "0.5" : p < 0.67 ? "1.18" : "1" };
};

export const Escribe: React.FC<{ texto: string; t: number; at: number; cps?: number; cursor?: boolean }> = ({ texto, t, at, cps = 30, cursor = true }) => {
  const n = Math.floor(clamp((t - at) * cps, 0, texto.length));
  return (
    <>
      {texto.slice(0, n)}
      {cursor && t >= at && (n < texto.length || parpadeo(t)) ? <span style={{ display: "inline-block", width: "0.5em", height: "1em", background: "currentColor", verticalAlign: "-0.12em", marginLeft: 4 }} /> : null}
    </>
  );
};

// HUD superior: serie + episodio, y casillas de misión opcionales
export const Hud: React.FC<{ ep: string; casillas?: { letra: string; estado: "" | "on" | "hecho" }[] }> = ({ ep, casillas }) => (
  <div style={{ position: "absolute", top: 70, left: 60, right: 60, display: "flex", justifyContent: "space-between", alignItems: "flex-start", zIndex: 20 }}>
    <div style={{ display: "flex", fontFamily: fuente.silk, fontWeight: 700, fontSize: 30 }}>
      <span style={{ background: C.papel, color: C.tinta, border: `8px solid ${C.tinta}`, padding: "8px 16px" }}>IA CON MÉTODO</span>
      <span style={{ background: C.acento, color: C.papel, border: `8px solid ${C.tinta}`, borderLeft: 0, padding: "8px 16px" }}>EP.{ep}</span>
    </div>
    {casillas ? (
      <div style={{ display: "flex", gap: 8 }}>
        {casillas.map((c) => (
          <span key={c.letra} style={{ width: 72, height: 72, border: `6px solid ${C.tinta}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fuente.silk, fontWeight: 700, fontSize: 40,
            background: c.estado === "hecho" ? C.acento : c.estado === "on" ? C.amarillo : C.tinta3, color: c.estado === "hecho" ? C.papel : c.estado === "on" ? C.tinta : C.tinta4,
            boxShadow: `inset 0 0 0 4px ${c.estado === "hecho" ? C.acento2 : c.estado === "on" ? C.crema : C.tinta2}` }}>{c.letra}</span>
        ))}
      </div>
    ) : null}
  </div>
);

// Cuadro de diálogo de RPG: escribe la frase palabra a palabra al ritmo de la voz
export const Dialogo: React.FC<{ linea: Linea; nombre?: string; logo?: string }> = ({ linea, nombre = "CHRIS", logo }) => {
  const t = useT();
  const fs = linea.frases;
  const f = fs.find((x) => t >= x.inicio - 0.05 && t < x.fin + 0.3) || [...fs].reverse().find((x) => t >= x.fin);
  let contenido: React.ReactNode = null, fin = false;
  if (f && t >= fs[0].inicio - 0.05) {
    const paginas: number[][] = [];
    let pag: number[] = [], len = 0;
    const total = f.palabras.reduce((s, w) => s + w.p.length + 1, 0);
    const objetivo = total / Math.ceil(total / 70); // páginas equilibradas, sin una palabra suelta al final
    f.palabras.forEach((w, i) => {
      if (len + w.p.length / 2 > objetivo && pag.length) { paginas.push(pag); pag = []; len = 0; }
      pag.push(i); len += w.p.length + 1;
    });
    paginas.push(pag);
    let k = paginas.findIndex((pg) => t < f.palabras[pg[pg.length - 1]].f + 0.25);
    if (k < 0) k = paginas.length - 1;
    contenido = paginas[k].map((i) => {
      const w = f.palabras[i];
      const estado = t >= w.f ? "dicha" : t >= w.i ? "ahora" : "luego";
      return <span key={i} style={{ visibility: estado === "luego" ? "hidden" : "visible", color: estado === "ahora" ? C.acento : C.tinta }}>{w.p} </span>;
    });
    fin = t >= f.palabras[paginas[k][paginas[k].length - 1]].f;
  }
  return (
    <div style={{ position: "absolute", left: 48, right: 120, top: 1330, height: 300, display: "flex", zIndex: 30 }}>
      <div style={{ width: 200, height: 200, background: C.acento, border: `10px solid ${C.tinta}`, boxShadow: `inset 0 0 0 8px ${C.acento2}`, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        {logo ? <Img src={logo} style={{ width: 180, height: 180, objectFit: "contain", imageRendering: "pixelated" }} /> : <Sprite filas={SPR.ca} px={16} />}
      </div>
      <Caja style={{ flex: 1, position: "relative", padding: "24px 30px", fontSize: 52, lineHeight: 1.22, borderLeft: 0 }}>
        <div style={{ position: "absolute", top: -46, left: 20, fontFamily: fuente.silk, fontWeight: 700, fontSize: 30, background: C.tinta, color: C.amarillo, padding: "6px 16px" }}>{nombre}</div>
        {contenido}
        <div style={{ position: "absolute", right: 26, bottom: 16, width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `18px solid ${C.acento}`, visibility: fin && parpadeo(t, 3) ? "visible" : "hidden" }} />
      </Caja>
    </div>
  );
};
