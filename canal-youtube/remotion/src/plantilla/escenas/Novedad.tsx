// Novedad · titular con fecha, qué hace, dónde está disponible y si funciona en España.
import React from "react";
import { K, SANS } from "../estilo";
import { Chip, sinCorte } from "../piezas";
import { entra, useMuelle, usePalabra } from "../tiempo";
import { EscenaNovedad } from "../tipos";

export const Novedad: React.FC<{ n: number; d: EscenaNovedad }> = ({ n, d }) => {
  const m = useMuelle();
  const w = usePalabra(n);
  const si = d.espana.estado === "si";
  const c = si ? K.verde : K.rojo;
  const pEsp = m(w(d.espana.palabra), 10);
  return (
    <div style={{ position: "absolute", inset: 0, padding: "44px 48px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, ...entra(m(0), 20) }}>
        <Chip fondo={K.azul} size={26}>NOVEDAD</Chip>
        <Chip fondo="#2C3666" color="#E9ECFA" size={26}>{d.ia}</Chip>
        <span style={{ flex: 1 }} />
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: "#AEB6D8", whiteSpace: "nowrap" }}>{d.fecha}</span>
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.12, color: "white", letterSpacing: -1, marginTop: 34, ...entra(m(0.15), 30) }}>{sinCorte(d.titular)}</div>
      <div style={{ marginTop: 30 }}>
        {d.puntos.map((pt) => (
          <div key={pt.texto} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 16, ...entra(m(w(pt.palabra) - 0.1, 16), 24) }}>
            <span style={{ width: 40, height: 40, borderRadius: 12, background: `${K.azulLuz}33`, border: `3px solid ${K.azulLuz}`, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 26, color: K.azulLuz }}>✓</span>
            <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, color: "#E9ECFA" }}>{sinCorte(pt.texto)}</span>
          </div>
        ))}
      </div>
      {d.paises ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "#8E97C2", marginBottom: 14, ...entra(m(w(d.paises.palabra) - 0.2), 10) }}>DISPONIBLE EN</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {d.paises.lista.map((p, k) => (
              <span key={p} style={{ scale: `${m(w(d.paises!.palabra) + k * 0.25, 12)}` }}><Chip fondo="#232C55" color="#D7DCF5" size={28}>{p}</Chip></span>
            ))}
          </div>
        </div>
      ) : null}
      {/* ¿En España? */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 46, display: "flex", justifyContent: "center", scale: `${0.6 + 0.4 * pEsp}`, opacity: Math.min(1, pEsp * 1.6) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "22px 40px", borderRadius: 28, background: `${c}26`, border: `4px solid ${c}`, boxShadow: `0 0 50px ${c}55` }}>
          <span style={{ width: 64, height: 64, borderRadius: 32, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 40, color: "white" }}>{si ? "✓" : "✗"}</span>
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: "white", whiteSpace: "nowrap" }}>{d.espana.texto}</span>
        </div>
      </div>
    </div>
  );
};
