// Pantalla oscura con las insignias de un método (una letra por paso) y su nombre.
import React from "react";
import { K, SANS, SERIF, color } from "../estilo";
import { Insignia, PantallaOscura, Tarjeta, Titulo } from "../piezas";
import { entra, useMuelle, usePalabra } from "../tiempo";
import { EscenaInsignias, Paso } from "../tipos";

// Si abre el vídeo (titulo), el título va encima: el primer fotograma tiene que decir de qué va
export const Insignias: React.FC<{ n: number; d: EscenaInsignias; lista: Paso[]; titulo?: string[] }> = ({ n, d, lista, titulo }) => {
  const m = useMuelle();
  const w = usePalabra(n);
  const entrada = titulo ? -2 : w(d.palabra);
  const nombre = w(d.palabraNombre);
  return (
    <PantallaOscura>
      {titulo ? <Titulo linea1={titulo[0]} linea2={titulo[1]} claro /> : null}
      <Tarjeta clara style={{ left: 110, top: 560, width: 860, height: 540 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 64 }}>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: "#6B7088", marginBottom: 40 }}>{d.etiqueta}</div>
          <div style={{ display: "flex", gap: 22 }}>
            {lista.map((L, i) => {
              const p = m(entrada + i * 0.1, 11);
              return <div key={L.l} style={{ scale: `${p}`, rotate: `${(1 - p) * -20}deg` }}><Insignia l={L.l} color={color(L.color)} size={130} /></div>;
            })}
          </div>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 76, color: K.tinta, marginTop: 44, ...entra(m(nombre), 30) }}>{d.nombre}</div>
        </div>
      </Tarjeta>
    </PantallaOscura>
  );
};
