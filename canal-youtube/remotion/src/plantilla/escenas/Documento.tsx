// Error o caso real · un documento (texto o tabla) sobre el que cae un sello, y una nota final.
import React from "react";
import { K, SANS, SERIF, color } from "../estilo";
import { LineaTexto, Sello, sinCorte } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaDocumento } from "../tipos";

export const Documento: React.FC<{ n: number; d: EscenaDocumento }> = ({ n, d }) => {
  const t = useT();
  const m = useMuelle();
  const w = usePalabra(n);
  const sello = d.sello ? w(d.sello.palabra) : Infinity;
  // cada columna de la tabla ocupa según su texto más largo
  const anchos = d.tabla ? d.tabla.columnas.map((c, j) => Math.max(c.length, ...d.tabla!.filas.map((f) => (f[j] ?? "").length))) : [];
  const marcarAt = d.tabla?.palabraMarcar ? w(d.tabla.palabraMarcar) : sello;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", inset: "40px 40px 40px 40px", background: "#FBFAF7", borderRadius: 20, padding: "38px 40px", boxShadow: "0 20px 60px rgba(0,0,0,0.45)", ...entra(m(0), 40) }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: K.gris, paddingBottom: 14, borderBottom: "2px solid #E3DED3" }}>{d.titulo}</div>
        {d.texto ? (
          <>
            <LineaTexto ancho="92%" color="#E3DED3" /><LineaTexto ancho="70%" color="#E3DED3" />
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 48, lineHeight: 1.3, color: K.tinta, margin: "22px 0",
              textDecoration: t >= sello ? `line-through ${K.rojo}55` : "none" }}>{sinCorte(d.texto)}</div>
            <LineaTexto ancho="85%" color="#E3DED3" /><LineaTexto ancho="60%" color="#E3DED3" />
          </>
        ) : null}
        {d.tabla ? (
          <div style={{ marginTop: 22, borderRadius: 14, overflow: "hidden", border: "2px solid #E3DED3" }}>
            <div style={{ display: "flex", background: K.azulSuave }}>
              {d.tabla.columnas.map((c, j) => <div key={c} style={{ flex: anchos[j], padding: "14px 10px", fontFamily: SANS, fontWeight: 800, fontSize: 24, color: K.azul, whiteSpace: "nowrap" }}>{c}</div>)}
            </div>
            {d.tabla.filas.map((f, k) => {
              const mal = d.tabla!.marcar?.includes(k) && t >= marcarAt;
              return (
                <div key={k} style={{ display: "flex", borderTop: "2px solid #EEE9DF", background: mal ? `${K.rojo}1F` : "transparent", ...entra(m(w(d.tabla!.palabra) + k * 0.12, 18), 16) }}>
                  {f.map((c, j) => <div key={j} style={{ flex: anchos[j], padding: "16px 10px", fontFamily: SANS, fontWeight: 600, fontSize: 26, color: mal ? K.rojo : K.tinta, whiteSpace: "nowrap", overflow: "hidden" }}>{c}</div>)}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      {d.sello ? <Sello texto={d.sello.texto} color={color(d.sello.color)} p={m(sello, 12)} opacidad={m(sello, 30)} size={d.tabla ? 56 : 84} style={{ left: 0, right: 0, top: d.tabla ? 646 : 395, display: "flex", justifyContent: "center" }} /> : null}
      {d.nota ? (
        <div style={{ position: "absolute", left: 70, right: 70, bottom: 64, display: "flex", justifyContent: "center", ...entra(m(w(d.nota.palabra), 14), 40) }}>
          <div style={{ background: K.azul, color: "white", fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.3, padding: "22px 32px", borderRadius: "28px 28px 8px 28px", boxShadow: `0 20px 50px rgba(0,0,0,0.45), 0 0 40px ${K.azulLuz}66`, textAlign: "center" }}>
            {sinCorte(d.nota.texto)}
          </div>
        </div>
      ) : null}
    </div>
  );
};
