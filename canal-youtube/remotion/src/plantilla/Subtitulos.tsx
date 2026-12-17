// Subtítulos grandes palabra a palabra, en trozos de hasta 3 palabras. Las palabras clave van en serif azul.
import React, { useMemo } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { K, SANS, SERIF } from "./estilo";
import { Palabra, limpia, useLinea, useT } from "./tiempo";

type Trozo = { palabras: Palabra[]; i: number; f: number };

export const Subtitulos: React.FC<{ top: number; oscuro: boolean; claves: string[] }> = ({ top, oscuro, claves }) => {
  const linea = useLinea();
  const t = useT();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const clave = useMemo(() => new Set(claves.map(limpia)), [claves]);
  const trozos = useMemo(() => {
    const out: Trozo[] = [];
    for (const fr of linea.frases) {
      let actual: Palabra[] = [];
      fr.palabras.forEach((p, k) => {
        actual.push(p);
        const corte = /[.,:;?!…]$/.test(p.p) || actual.length >= 3 || k === fr.palabras.length - 1;
        if (corte) { out.push({ palabras: actual, i: actual[0].i, f: actual[actual.length - 1].f }); actual = []; }
      });
    }
    return out;
  }, [linea]);
  const k = trozos.findIndex((x, j) => t >= x.i - 0.02 && t < (trozos[j + 1]?.i ?? x.f + 0.6) && t < x.f + 0.6);
  if (k < 0) return null;
  const tr = trozos[k];
  const p = spring({ frame: frame - Math.round(tr.i * fps), fps, config: { damping: 14, mass: 0.5, stiffness: 200 } });
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", scale: `${0.85 + 0.15 * p}`, opacity: Math.min(1, p * 2) }}>
      {tr.palabras.map((pp, j) => {
        const esClave = clave.has(limpia(pp.p));
        return (
          <span key={j} style={esClave
            ? { fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 84, color: oscuro ? "#9DB0FF" : K.azul }
            : { fontFamily: SANS, fontWeight: 800, fontSize: 68, color: oscuro ? "white" : K.tinta, letterSpacing: -1 }}>
            {pp.p}{j < tr.palabras.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
};
