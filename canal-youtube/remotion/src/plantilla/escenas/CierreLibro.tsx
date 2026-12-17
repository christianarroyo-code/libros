// Cierre con «Guárdalo», el libro y el aviso del enlace (cierre actual del Short 001; se revisa en la tarea 2).
import React from "react";
import { interpolate } from "remotion";
import { K, SANS, SERIF } from "../estilo";
import { Chip, Logo, PantallaOscura } from "../piezas";
import { entra, useMuelle, usePalabra } from "../tiempo";
import { EscenaCierreLibro } from "../tipos";

const Libro: React.FC<{ giro: number; titulo: string[]; subtitulo: string }> = ({ giro, titulo, subtitulo }) => (
  <div style={{ perspective: 1400 }}>
    <div style={{ width: 330, height: 460, rotate: `y ${giro}deg`, transformStyle: "preserve-3d", borderRadius: "8px 18px 18px 8px", background: `linear-gradient(135deg, ${K.azul} 0%, #0B1C8C 100%)`,
      boxShadow: `-14px 0 0 #0A1770 inset, 0 40px 80px rgba(0,0,0,0.55), 0 0 90px ${K.azulLuz}66`, padding: "60px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ width: 70, height: 8, background: K.amarillo, borderRadius: 4, marginBottom: 30 }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 64, color: "white", lineHeight: 1.0 }}>
          {titulo.map((x, k) => <React.Fragment key={k}>{k > 0 ? <br /> : null}{x}</React.Fragment>)}
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "#C9D2FF", marginTop: 20 }}>{subtitulo}</div>
      </div>
      <Logo blanco alto={30} />
    </div>
  </div>
);

export const CierreLibro: React.FC<{ n: number; d: EscenaCierreLibro }> = ({ n, d }) => {
  const m = useMuelle();
  const w = usePalabra(n);
  const metodo = w(d.libro.palabra);
  const capitulo = w(d.chip.palabra);
  const uno = w(d.enlace.palabra);
  const g = m(0, 14);
  const libro = m(metodo, 14);
  return (
    <PantallaOscura>
      {/* guárdalo */}
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", scale: `${g}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: "white", borderRadius: 999, padding: "20px 44px", boxShadow: `0 0 60px ${K.azulLuz}66` }}>
          <svg width="44" height="56" viewBox="0 0 22 28"><path d="M2 2h18v24l-9-6-9 6z" fill={K.azul} /></svg>
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, color: K.tinta }}>{d.guardalo}</span>
        </div>
      </div>
      {/* el libro */}
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: libro, translate: `0px ${(1 - libro) * 120}px` }}>
        <Libro giro={interpolate(libro, [0, 1], [-50, -16])} titulo={d.libro.titulo} subtitulo={d.libro.subtitulo} />
      </div>
      <div style={{ position: "absolute", top: 560, left: 690, rotate: "6deg", scale: `${m(capitulo, 10)}` }}><Chip fondo={K.amarillo} color={K.tinta} size={36}>{d.chip.texto}</Chip></div>
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", ...entra(m(uno, 14), 40) }}>
        <div style={{ background: "white", borderRadius: 30, padding: "26px 50px", textAlign: "center", boxShadow: `0 0 70px ${K.azulLuz}77` }}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 64, color: K.azul }}>{d.enlace.titulo}</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34, color: K.tinta, marginTop: 6 }}>{d.enlace.subtitulo}</div>
        </div>
      </div>
    </PantallaOscura>
  );
};
