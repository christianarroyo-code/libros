// Cierre: botón «Guárdalo» que se pulsa y se rellena (invita a guardar), tarjeta con la web y botón de seguir.
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { K, SANS, SERIF } from "../estilo";
import { PantallaOscura } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaCierre } from "../tipos";

const Marcador: React.FC<{ relleno: number; size: number }> = ({ relleno, size }) => (
  <svg width={size * 0.8} height={size} viewBox="0 0 22 28" style={{ overflow: "visible" }}>
    <path d="M2 2h18v24l-9-6-9 6z" fill={relleno > 0.5 ? K.amarillo : "none"} stroke={relleno > 0.5 ? K.amarillo : K.azul} strokeWidth={2.6} strokeLinejoin="round" />
  </svg>
);

export const Cierre: React.FC<{ n: number; d: EscenaCierre }> = ({ n, d }) => {
  const t = useT();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = useMuelle();
  const w = usePalabra(n);
  const g = w(d.guardar.palabra);
  const pulsa = g + 0.9; // el dedo pulsa el botón
  const entrada = m(g - 0.2, 14);
  // dedo: llega, pulsa y se va
  const dedoLlega = m(pulsa - 0.5, 18);
  const dedoSale = m(pulsa + 0.35, 18);
  const presion = interpolate(t, [pulsa - 0.08, pulsa, pulsa + 0.12], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const relleno = t >= pulsa ? 1 : 0;
  const salto = m(pulsa, 8, 0.5); // rebote del icono al guardarse
  const onda = interpolate(t, [pulsa, pulsa + 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); // chispas
  const latido = t > pulsa + 1 ? 1 + 0.035 * Math.sin((frame / fps) * 5) : 1; // sigue invitando a guardar
  return (
    <PantallaOscura>
      {/* Guárdalo */}
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", scale: `${entrada * presion * latido}` }}>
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
            <Marcador relleno={relleno} size={100} />
          </div>
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 92, color: K.tinta }}>{d.guardar.texto}</span>
          {/* dedo (marca de toque) */}
          <div style={{ position: "absolute", left: 86, top: 52, width: 104, height: 104, borderRadius: 999, background: "rgba(255,255,255,0.55)", border: "6px solid white",
            boxShadow: `0 0 0 4px ${K.azulLuz}, 0 14px 40px rgba(0,0,0,0.45)`, opacity: dedoLlega * (1 - dedoSale),
            translate: `${(1 - dedoLlega) * 200 + dedoSale * 140}px ${(1 - dedoLlega) * 300 + dedoSale * 200}px`, scale: `${presion * 0.95}` }} />
        </div>
      </div>
      {/* la web */}
      {d.web ? (
        <div style={{ position: "absolute", top: 600, left: 0, right: 0, display: "flex", justifyContent: "center", ...entra(m(w(d.web.palabra) - 0.1, 14), 40) }}>
          <div style={{ background: "white", borderRadius: 30, padding: "28px 56px", textAlign: "center", boxShadow: `0 0 70px ${K.azulLuz}77` }}>
            <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 36, color: K.gris }}>{d.web.sub}</div>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 88, color: K.azul, whiteSpace: "nowrap", marginTop: 4 }}>{d.web.texto}</div>
          </div>
        </div>
      ) : null}
      {/* sígueme */}
      {d.seguir ? (
        <div style={{ position: "absolute", top: 900, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, scale: `${m(w(d.seguir.palabra), 10)}` }}>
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
