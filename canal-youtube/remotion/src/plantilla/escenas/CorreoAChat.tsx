// Truco · un correo genérico con sello y, después, el encargo pobre que lo provocó.
import React from "react";
import { K, SANS } from "../estilo";
import { Chip, Escribe, LineaTexto, Sello, Ventana } from "../piezas";
import { entra, useMuelle, usePalabra, useT } from "../tiempo";
import { EscenaCorreoAChat } from "../tipos";

export const CorreoAChat: React.FC<{ n: number; d: EscenaCorreoAChat }> = ({ n, d }) => {
  const t = useT();
  const m = useMuelle();
  const w = usePalabra(n);
  const sello = w(d.sello.palabra);
  const cambio = w(d.cambio);
  const como = w(d.chat.palabraAviso);
  const a = 1 - m(cambio - 0.1, 200);
  const b = m(cambio, 18);
  return (
    <>
      {/* correo genérico */}
      <div style={{ position: "absolute", inset: 0, padding: 50, opacity: a, scale: `${0.96 + 0.04 * a}` }}>
        <div style={entra(m(0))}>
          <Ventana titulo="Nuevo mensaje">
            <div style={{ fontFamily: SANS, fontSize: 28, color: "#8E97C2", borderBottom: "2px solid #2C3666", paddingBottom: 14 }}>Para: <span style={{ color: "#D7DCF5" }}>{d.correo.para}</span></div>
            <div style={{ fontFamily: SANS, fontSize: 28, color: "#8E97C2", borderBottom: "2px solid #2C3666", padding: "14px 0" }}>Asunto: <span style={{ color: "#D7DCF5" }}>{d.correo.asunto}</span></div>
            <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 38, lineHeight: 1.45, color: "#E9ECFA", whiteSpace: "pre-wrap", minHeight: 330, paddingTop: 20 }}>
              <Escribe texto={d.correo.texto} t={t} at={d.correo.empieza ?? 0.5} cps={d.correo.cps ?? 46} />
            </div>
          </Ventana>
        </div>
        <Sello texto={d.sello.texto} color={K.rojo} fondo="rgba(229,72,77,0.08)" p={m(sello, 12)} opacidad={m(sello, 30)} style={{ left: 330, top: 430 }} />
      </div>
      {/* el problema: el encargo */}
      <div style={{ position: "absolute", inset: 0, padding: 50, opacity: b, scale: `${0.94 + 0.06 * b}` }}>
        <Ventana titulo={d.chat.titulo}>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <div style={{ background: K.azul, color: "white", fontFamily: SANS, fontWeight: 600, fontSize: 40, padding: "22px 30px", borderRadius: "30px 30px 8px 30px", maxWidth: 640,
              outline: t >= como ? `5px solid ${K.rojo}` : "none", outlineOffset: 8 }}>
              {d.chat.mensaje}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26, ...entra(m(como), 20) }}>
            <Chip fondo={K.rojo} size={30}>{d.chat.aviso}</Chip>
          </div>
          <div style={{ marginTop: 40, background: "#232C55", borderRadius: "30px 30px 30px 8px", padding: "20px 30px", width: 600 }}>
            <LineaTexto ancho="90%" /><LineaTexto ancho="75%" /><LineaTexto ancho="82%" /><LineaTexto ancho="40%" />
          </div>
        </Ventana>
      </div>
    </>
  );
};
