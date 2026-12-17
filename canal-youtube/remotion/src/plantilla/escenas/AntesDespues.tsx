// Truco · el resultado de antes (apagado) frente al de después, con sello final.
import React from "react";
import { K, SANS } from "../estilo";
import { Chip, Ventana } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaAntesDespues } from "../tipos";

export const AntesDespues: React.FC<{ n: number; d: EscenaAntesDespues }> = ({ n, d }) => {
  const t = useT();
  const m = useMuelle();
  const w = usePalabra(n);
  const dos = w(d.despues.palabra);
  const fin = w(d.final.palabra);
  const linea = (txt: string, at: number, marca?: boolean) => (
    <div key={txt} style={{ ...entra(m(at, 18), 14), marginBottom: 6 }}>
      <span style={{ background: marca && t > at + 0.3 ? `${K.amarillo}55` : "transparent", borderRadius: 6, padding: "0 4px" }}>{txt}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, padding: 44, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ position: "relative", ...entra(m(0), 20) }}>
        <Ventana titulo={d.antes.titulo} style={{ opacity: 0.75 }}>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 32, lineHeight: 1.4, color: "#AEB6D8" }}>{d.antes.texto}</div>
        </Ventana>
        <div style={{ position: "absolute", right: 26, top: -24, scale: `${m(0.4, 10)}` }}><Chip fondo={K.rojo} size={34}>{d.antes.chip}</Chip></div>
      </div>
      <div style={{ position: "relative", ...entra(m(dos - 0.15, 16), 60) }}>
        <Ventana titulo={d.despues.titulo} style={{ background: "#FBFAF7", border: `3px solid ${K.azulLuz}` }}>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 36, lineHeight: 1.4, color: K.tinta }}>
            {d.despues.lineas.map((l, k) => linea(l.texto, dos + 0.35 * k, l.marca))}
          </div>
        </Ventana>
        <div style={{ position: "absolute", right: 26, top: -24, scale: `${m(dos, 10)}` }}><Chip fondo={K.amarillo} color={K.tinta} size={34}>{d.despues.chip}</Chip></div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", scale: `${m(fin, 10)}` }}><Chip fondo={K.verde} size={42}>{d.final.texto}</Chip></div>
    </div>
  );
};
