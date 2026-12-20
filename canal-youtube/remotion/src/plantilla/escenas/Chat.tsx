// Chat · tus mensajes a la derecha y los de la IA a la izquierda; aparecen al sonar su palabra.
// Si no caben, los primeros suben y salen por arriba. `resaltar` marca en amarillo un trozo del texto.
import React from "react";
import { K, SANS } from "../estilo";
import { sinCorte } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaChat } from "../tipos";

export const Chat: React.FC<{ n: number; d: EscenaChat }> = ({ n, d }) => {
  const t = useT();
  const m = useMuelle();
  const w = usePalabra(n);
  const visibles = d.mensajes.map((x) => ({ ...x, at: w(x.palabra) + (x.retraso ?? 0) })).filter((x) => t >= x.at - 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 64, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 30px", borderBottom: "2px solid #2C3666", background: "#202950" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
        <span style={{ flex: 1, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#AEB6D8", marginRight: 70 }}>{d.titulo}</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 22, padding: "26px 36px 64px" }}>
        {visibles.map((x, k) => {
          const tuyo = x.de === "tu";
          const p = m(x.at - 0.15, 16);
          const marca = t >= x.at + 0.5;
          const texto = sinCorte(x.texto);
          const r = x.resaltar ? sinCorte(x.resaltar) : "";
          const i = r ? texto.indexOf(r) : -1;
          return (
            <div key={k} style={{ display: "flex", justifyContent: tuyo ? "flex-end" : "flex-start", flex: "none", ...entra(p, 30) }}>
              <div style={{ maxWidth: 720, whiteSpace: "pre-wrap", fontFamily: SANS, fontWeight: tuyo ? 600 : 500, fontSize: 38, lineHeight: 1.35, padding: "22px 30px",
                background: tuyo ? K.azul : "#232C55", color: tuyo ? "white" : "#E9ECFA", borderRadius: tuyo ? "30px 30px 8px 30px" : "30px 30px 30px 8px" }}>
                {i < 0 ? texto : (
                  <>
                    {texto.slice(0, i)}
                    <span style={{ background: marca ? K.amarillo : "transparent", color: marca ? K.tinta : "inherit", borderRadius: 8, padding: "0 6px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{r}</span>
                    {texto.slice(i + r.length)}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
