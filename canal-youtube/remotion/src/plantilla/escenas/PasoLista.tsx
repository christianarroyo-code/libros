// Skill / método · lista de pasos que se completa: el paso activo se escribe y los anteriores quedan marcados.
import React from "react";
import { K, SANS, color } from "../estilo";
import { Escribe, Insignia } from "../piezas";
import { entra, inicioEscena, useLinea, useMuelle, useT } from "../tiempo";
import { EscenaPaso, Paso } from "../tipos";

export const PasoLista: React.FC<{ n: number; d: EscenaPaso; lista: Paso[] }> = ({ n, d, lista }) => {
  const t = useT();
  const m = useMuelle();
  const linea = useLinea();
  const i = d.paso;
  // el ejemplo empieza a escribirse al terminar la palabra con dos puntos («Contexto:»)
  const frase = linea.frases.find((f) => f.escena === n)!;
  const dosPuntos = frase.palabras.find((p) => p.p.endsWith(":"));
  const ejAt = dosPuntos ? dosPuntos.f - inicioEscena(linea, n) : 1;
  // el ejemplo tiene que quedar entero y legible al menos 1 s antes de que cambie la escena
  const esc = linea.escenas.find((e) => e.escena === n)!;
  // listas largas (6 o más): filas más bajas para que quepa el ejemplo del último paso
  const larga = lista.length > 5;
  const cps = Math.max(38, lista[i].ej.length / Math.max(0.6, esc.fin - esc.inicio - ejAt - 1));
  return (
    <div style={{ position: "absolute", inset: 0, padding: "44px 46px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: "#AEB6D8", letterSpacing: 3 }}>{d.etiqueta}</span>
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: "#6E78A8" }}>{i + 1}/{lista.length}</span>
      </div>
      {lista.map((L, k) => {
        if (k > i) return <div key={L.l} style={{ height: larga ? 50 : 64, marginBottom: larga ? 8 : 12, borderRadius: 24, border: "2px dashed #2C3666" }} />;
        const activa = k === i;
        const c = color(L.color);
        const p = activa ? m(0.05, 14) : 1;
        return (
          <div key={L.l} style={{ marginBottom: larga ? 8 : 12, borderRadius: 24, padding: activa ? "22px 26px" : larga ? "6px 22px" : "12px 22px", background: activa ? `${c}22` : "#1A2140", border: `3px solid ${activa ? c : "#2C3666"}`,
            boxShadow: activa ? `0 0 40px ${c}44` : "none", ...entra(p, 30) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Insignia l={L.l} color={c} size={activa ? 76 : larga ? 38 : 44} hecha={!activa} />
              <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: activa ? 50 : larga ? 27 : 30, color: activa ? "white" : "#C9CFEA", flex: 1 }}>{L.nombre}</span>
              {!activa ? <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: K.verde }}>✓</span> : null}
            </div>
            {activa ? (
              <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: larga ? 34 : 37, lineHeight: 1.3, color: "#E9ECFA", marginTop: 16 }}>
                <Escribe texto={L.ej} t={t} at={ejAt} cps={cps} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
