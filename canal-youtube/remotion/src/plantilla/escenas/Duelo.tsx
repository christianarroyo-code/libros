// Duelo · la misma prueba en las tres IA: respuesta real de cada una, puntos por criterio y marcador.
import React from "react";
import { K, SANS, SERIF, color } from "../estilo";
import { sinCorte } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaDuelo } from "../tipos";

const Puntos: React.FC<{ n: number; c: string; p: number }> = ({ n, c, p }) => (
  <span style={{ display: "inline-flex", gap: 8 }}>
    {[0, 1, 2].map((k) => (
      <span key={k} style={{ width: 22, height: 22, borderRadius: 11, border: `3px solid ${k < n ? c : "#36406E"}`, background: k < n && p > (k + 1) / 4 ? c : "transparent", scale: `${k < n ? 0.6 + 0.4 * Math.min(1, p * 1.3) : 1}` }} />
    ))}
  </span>
);

export const Duelo: React.FC<{ n: number; d: EscenaDuelo }> = ({ n, d }) => {
  const t = useT();
  const m = useMuelle();
  const w = usePalabra(n);
  const totales = d.columnas.map((_, i) => d.criterios.reduce((s, c) => s + (c.puntos[i] ?? 0), 0));
  const max = Math.max(...totales);
  const ganador = totales.filter((x) => x === max).length === 1 ? totales.indexOf(max) : -1;
  const pMarc = m(w(d.marcador.palabra), 12);
  const verMarcador = t >= w(d.marcador.palabra) - 0.05;
  return (
    <div style={{ position: "absolute", inset: 0, padding: "36px 38px" }}>
      <div style={{ ...entra(m(0), 20) }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "#AEB6D8", marginBottom: 12 }}>EL ENCARGO</div>
        <div style={{ background: K.azul, color: "white", fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.3, padding: "16px 26px", borderRadius: "24px 24px 24px 8px" }}>{sinCorte(d.encargo)}</div>
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
        {d.columnas.map((col, i) => {
          const c = d.ocultarNombres && !verMarcador ? "#8A93BD" : color(col.color);
          const p = m(0.3 + i * 0.25, 16);
          const gana = verMarcador && i === ganador;
          return (
            <div key={col.nombre} style={{ flex: 1, borderRadius: 22, overflow: "hidden", background: "#1A2140", border: `3px solid ${gana ? c : "#2C3666"}`, boxShadow: gana ? `0 0 ${50 * pMarc}px ${c}88` : "none", ...entra(p, 40) }}>
              <div style={{ height: 8, background: c }} />
              <div style={{ padding: "14px 18px 0", fontFamily: SANS, fontWeight: 800, fontSize: 34, color: "white", whiteSpace: "nowrap" }}>{d.ocultarNombres && !verMarcador ? `Respuesta ${i + 1}` : col.nombre}</div>
              <div style={{ margin: "10px 14px", padding: "12px 14px", height: 150, boxSizing: "border-box", borderRadius: 14, background: "#232C55", fontFamily: SANS, fontWeight: 500, fontSize: 22, lineHeight: 1.35, color: "#C9CFEA" }}>
                <div style={{ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 4, overflow: "hidden" }}>{sinCorte(col.respuesta)}</div>
              </div>
              <div style={{ padding: "4px 18px 10px" }}>
                {d.criterios.map((cr) => {
                  const at = w(cr.palabra);
                  return (
                    <div key={cr.nombre} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 40, opacity: t >= at - 0.1 ? 1 : 0.35 }}>
                      <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "#AEB6D8" }}>{cr.nombre}</span>
                      <Puntos n={cr.puntos[i] ?? 0} c={c} p={m(at + i * 0.12, 14)} />
                    </div>
                  );
                })}
              </div>
              <div style={{ borderTop: "2px solid #2C3666", padding: "6px 0 10px", textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 60, color: gana ? c : "white", opacity: verMarcador ? 1 : 0, scale: `${0.6 + 0.4 * pMarc}` }}>
                {totales[i]}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 38, right: 38, bottom: 22, textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: 20, color: "#6E78A8" }}>{d.ficha}</div>
    </div>
  );
};
