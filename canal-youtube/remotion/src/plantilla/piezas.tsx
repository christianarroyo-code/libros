// Piezas visuales comunes a todos los Shorts.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { K, SANS, SERIF } from "./estilo";
import { useT } from "./tiempo";

export const Logo: React.FC<{ blanco?: boolean; alto?: number; style?: React.CSSProperties }> = ({ blanco, alto = 44, style }) => (
  <Img src={staticFile(blanco ? "marca/logo-blanco.png" : "marca/logo.png")} style={{ height: alto, ...style }} />
);

// Título fijo arriba: primera línea en sans y segunda en serif sobre azul
export const Titulo: React.FC<{ linea1: string; linea2: string; claro?: boolean }> = ({ linea1, linea2, claro }) => (
  <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 66, color: claro ? "white" : K.tinta, letterSpacing: -1.5, lineHeight: 1.05 }}>{linea1}</div>
    <div style={{ marginTop: 10, background: K.azul, padding: "2px 26px 10px", borderRadius: 6 }}>
      <span style={{ fontFamily: SERIF, fontWeight: 800, fontStyle: "italic", fontSize: 80, color: "white", lineHeight: 1.1 }}>{linea2}</span>
    </div>
    <div style={{ marginTop: 26, width: 900, height: 3, background: `linear-gradient(90deg, transparent, ${K.azul}33, transparent)` }} />
  </div>
);

// Tarjeta oscura con una franja de luz que recorre el borde
export const Tarjeta: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; clara?: boolean }> = ({ children, style, clara }) => {
  const t = useT();
  const ang = (t * 70) % 360;
  return (
    <div style={{ position: "absolute", borderRadius: 40, padding: 5, background: `conic-gradient(from ${ang}deg, ${K.azulLuz}33 0deg, ${K.azulLuz} 40deg, #A77BFF 70deg, ${K.azulLuz}33 110deg, ${K.azulLuz}22 180deg, ${K.terracota} 230deg, ${K.azulLuz}22 270deg)`, boxShadow: `0 0 60px ${K.azulLuz}55, 0 30px 80px rgba(13,18,36,0.35)`, ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 36, overflow: "hidden", position: "relative",
        background: clara ? "#FBFAF7" : `radial-gradient(120% 80% at 30% 0%, #1E2650 0%, ${K.noche2} 45%, ${K.noche} 100%)` }}>
        {children}
      </div>
    </div>
  );
};

// Ventana de aplicación (correo / chat) dentro de la tarjeta
export const Ventana: React.FC<{ titulo: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ titulo, children, style }) => (
  <div style={{ background: "#1A2140", border: "2px solid #2C3666", borderRadius: 26, overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.35)", ...style }}>
    <div style={{ height: 64, display: "flex", alignItems: "center", gap: 12, padding: "0 26px", borderBottom: "2px solid #2C3666", background: "#202950" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
      <span style={{ flex: 1, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#AEB6D8", marginRight: 70 }}>{titulo}</span>
    </div>
    <div style={{ padding: "26px 32px" }}>{children}</div>
  </div>
);

// Texto que se escribe letra a letra a partir del segundo `at`
export const Escribe: React.FC<{ texto: string; t: number; at: number; cps?: number }> = ({ texto, t, at, cps = 40 }) => {
  const n = Math.floor(Math.max(0, Math.min(texto.length, (t - at) * cps)));
  const cursor = t >= at && (n < texto.length || Math.floor(t * 2) % 2 === 0);
  return (
    <>
      {texto.slice(0, n)}
      {cursor ? <span style={{ display: "inline-block", width: 3, height: "1em", background: K.azulLuz, verticalAlign: "-0.15em", marginLeft: 2 }} /> : null}
    </>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; fondo?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, fondo = K.azul, color = "white", size = 30, style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: `${size * 0.32}px ${size * 0.7}px`, borderRadius: 999, background: fondo, color, whiteSpace: "nowrap", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", ...style }}>
    {children}
  </span>
);

// Línea gris que simula texto
export const LineaTexto: React.FC<{ ancho: string; color?: string }> = ({ ancho, color = "#36406E" }) => (
  <div style={{ width: ancho, height: 18, borderRadius: 9, background: color, margin: "14px 0" }} />
);

export const Insignia: React.FC<{ l: string; color: string; size: number; hecha?: boolean }> = ({ l, color, size, hecha }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.28, background: hecha ? `${color}33` : color, border: hecha ? `3px solid ${color}` : "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: size * 0.56, color: hecha ? color : K.noche, flex: "none" }}>
    {l}
  </div>
);

// Pantalla oscura a toda página (para los momentos clave)
export const PantallaOscura: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(70% 45% at 50% 40%, #12324A 0%, #0A1626 55%, #05080F 100%)` }}>{children}</AbsoluteFill>
);

// Sello de goma que cae sobre un documento: `p` es el muelle de entrada (de 0 a 1)
export const Sello: React.FC<{ texto: string; color: string; p: number; opacidad: number; fondo?: string; size?: number; style?: React.CSSProperties }> = ({ texto, color, p, opacidad, fondo, size = 84, style }) => (
  <div style={{ position: "absolute", rotate: "-10deg", scale: `${interpolate(p, [0, 1], [2.4, 1])}`, opacity: opacidad, ...style }}>
    <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: size, color, border: `${Math.round(size * 0.095)}px solid ${color}`, borderRadius: 18, padding: "4px 26px", letterSpacing: 4, background: fondo ?? `${color}14`, whiteSpace: "nowrap" }}>{texto}</span>
  </div>
);

// Una cifra y su unidad nunca se separan en dos líneas («40 €», «30 %», «2 h»)
export const sinCorte = (s: string) => s.replace(/(\d)\s(?=(%|€|h\b|min\b|s\b|x\b))/g, "$1\u00A0");
