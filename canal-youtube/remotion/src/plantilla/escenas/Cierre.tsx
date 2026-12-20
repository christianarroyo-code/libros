// Cierre: botón principal (guardar, seguir, comentar o compartir) que se pulsa y se rellena,
// tarjeta con la web y botón de seguir. Web y seguir son opcionales.
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { K, SANS, SERIF } from "../estilo";
import { PantallaOscura } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaCierre, Momento } from "../tipos";

// Iconos de la acción: contorno azul antes de pulsar, relleno amarillo después
const Icono: React.FC<{ tipo: EscenaCierre["accion"]["tipo"]; lleno: boolean; size: number }> = ({ tipo, lleno, size }) => {
  const c = lleno ? K.amarillo : K.azul;
  const comun = { fill: lleno ? K.amarillo : "none", stroke: c, strokeWidth: 2.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (tipo === "guardar")
    return <svg width={size * 0.8} height={size} viewBox="0 0 22 28" style={{ overflow: "visible" }}><path d="M2 2h18v24l-9-6-9 6z" {...comun} /></svg>;
  if (tipo === "comentar")
    return <svg width={size} height={size} viewBox="0 0 28 28" style={{ overflow: "visible" }}><path d="M14 3C7.4 3 2 7.6 2 13.2c0 3 1.5 5.6 4 7.5L5 26l6-3.2c1 .3 2 .4 3 .4 6.6 0 12-4.6 12-10S20.6 3 14 3z" {...comun} /></svg>;
  if (tipo === "compartir")
    return <svg width={size} height={size} viewBox="0 0 28 28" style={{ overflow: "visible" }}><path d="M16 3l10 9.5L16 22v-5.5C9 16.5 5 19 2 25c1-8 5-13.5 14-14.5z" {...comun} /></svg>;
  // seguir: círculo con «+» que pasa a «✓»
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" style={{ overflow: "visible" }}>
      <circle cx="14" cy="14" r="12" {...comun} />
      <path d={lleno ? "M8 14.5l4 4 8-9" : "M14 8v12M8 14h12"} fill="none" stroke={lleno ? "white" : K.azul} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Cierre: React.FC<{ n: number; d: EscenaCierre }> = ({ n, d }) => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = useMuelle();
  const w = usePalabra(n);
  const cuando = (x: Momento) => w(x.palabra) + (x.retraso ?? 0);
  const g = cuando(d.accion);
  const pulsa = g + 0.9; // el dedo pulsa el botón
  const entrada = m(g - 0.2, 14);
  // dedo: llega, pulsa y se va
  const dedoLlega = m(pulsa - 0.5, 18);
  const dedoSale = m(pulsa + 0.35, 18);
  const presion = interpolate(t, [pulsa - 0.08, pulsa, pulsa + 0.12], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const relleno = t >= pulsa ? 1 : 0;
  const salto = m(pulsa, 8, 0.5); // rebote del icono al pulsarse
  const onda = interpolate(t, [pulsa, pulsa + 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); // chispas
  const latido = t > pulsa + 1 ? 1 + 0.035 * Math.sin((frame / fps) * 5) : 1; // sigue invitando a pulsar
  return (
    <PantallaOscura>
      {/* acción principal */}
      <div style={{ position: "absolute", top: d.web || d.seguir ? 250 : 620, left: 0, right: 0, display: "flex", justifyContent: "center", scale: `${entrada * presion * latido}` }}>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 32, background: "white", borderRadius: 999, padding: "34px 74px",
          boxShadow: `0 0 ${60 + 60 * relleno}px ${relleno ? K.amarillo : K.azulLuz}${relleno ? "99" : "66"}` }}>
          <div style={{ position: "relative", scale: `${1 + 0.35 * salto * (1 - salto) * 4 * relleno}` }}>
            {/* ondas y chispas al pulsar */}
            {[0, 0.18].map((r) => {
              const o = interpolate(t, [pulsa + r, pulsa + r + 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return <div key={r} style={{ position: "absolute", left: "50%", top: "50%", width: 90, height: 90, marginLeft: -45, marginTop: -45, borderRadius: 999,
                border: `7px solid ${K.amarillo}`, scale: `${1 + o * 2.8}`, opacity: t >= pulsa + r ? 1 - o : 0 }} />;
            })}
            {Array.from({ length: 8 }, (_, k) => (
              <div key={k} style={{ position: "absolute", left: "50%", top: "50%", width: 8, height: 30, marginLeft: -4, marginTop: -15, borderRadius: 4, background: K.amarillo,
                rotate: `${k * 45}deg`, translate: `${Math.sin((k * Math.PI) / 4) * (50 + 60 * onda)}px ${-Math.cos((k * Math.PI) / 4) * (50 + 60 * onda)}px`, opacity: t >= pulsa ? 1 - onda : 0 }} />
            ))}
            <Icono tipo={d.accion.tipo} lleno={relleno > 0.5} size={100} />
          </div>
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: Math.min(92, Math.round(1150 / Math.max(1, d.accion.texto.length))), color: K.tinta, whiteSpace: "nowrap" }}>{d.accion.texto}</span>
          {/* dedo (marca de toque) */}
          <div style={{ position: "absolute", left: 86, top: 52, width: 104, height: 104, borderRadius: 999, background: "rgba(255,255,255,0.55)", border: "6px solid white",
            boxShadow: `0 0 0 4px ${K.azulLuz}, 0 14px 40px rgba(0,0,0,0.45)`, opacity: dedoLlega * (1 - dedoSale),
            translate: `${(1 - dedoLlega) * 200 + dedoSale * 140}px ${(1 - dedoLlega) * 300 + dedoSale * 200}px`, scale: `${presion * 0.95}` }} />
        </div>
      </div>
      {/* la web */}
      {d.web ? (
        <div style={{ position: "absolute", top: 600, left: 0, right: 0, display: "flex", justifyContent: "center", ...entra(m(cuando(d.web) - 0.1, 14), 40) }}>
          <div style={{ background: "white", borderRadius: 30, padding: "28px 56px", textAlign: "center", boxShadow: `0 0 70px ${K.azulLuz}77` }}>
            <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 36, color: K.gris }}>{d.web.sub}</div>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 88, color: K.azul, whiteSpace: "nowrap", marginTop: 4 }}>{d.web.texto}</div>
          </div>
        </div>
      ) : null}
      {/* sígueme */}
      {d.seguir ? (
        <div style={{ position: "absolute", top: d.web ? 900 : 600, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, scale: `${m(cuando(d.seguir), 10)}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, background: K.azul, borderRadius: 999, padding: "20px 50px", boxShadow: `0 0 60px ${K.azulLuz}88` }}>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 60, color: "white", lineHeight: 1 }}>+</span>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 60, color: "white" }}>{d.seguir.texto}</span>
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, color: "#C9D2FF" }}>{d.seguir.sub}</div>
        </div>
      ) : null}
    </PantallaOscura>
  );
};
