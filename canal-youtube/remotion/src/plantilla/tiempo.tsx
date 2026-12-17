// Sincronización con la voz: la línea de tiempo (la genera motor/tiempos.py) llega por contexto.
import React, { createContext, useContext } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export type Palabra = { p: string; i: number; f: number };
export type Frase = { escena: number; texto: string; inicio: number; fin: number; palabras: Palabra[] };
export type Linea = { duracion: number; audio?: boolean; escenas: { escena: number; inicio: number; fin: number }[]; frases: Frase[] };

const Ctx = createContext<Linea | null>(null);
export const LineaProvider: React.FC<{ linea: Linea; children: React.ReactNode }> = ({ linea, children }) => <Ctx.Provider value={linea}>{children}</Ctx.Provider>;
export const useLinea = () => {
  const l = useContext(Ctx);
  if (!l) throw new Error("Falta la línea de tiempo");
  return l;
};

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
export const limpia = (s: string) => s.toLowerCase().replace(/[^a-z0-9áéíóúüñ]/g, "");
export const inicioEscena = (linea: Linea, n: number) => linea.escenas.find((e) => e.escena === n)!.inicio;

// w(palabra, n): segundo (relativo a la escena) en que suena la n-ésima palabra que empieza por `palabra`
export const usePalabra = (escena: number) => {
  const linea = useLinea();
  return (pal: string, n = 1) => {
    let k = 0;
    for (const f of linea.frases.filter((x) => x.escena === escena))
      for (const p of f.palabras) if (limpia(p.p).startsWith(limpia(pal)) && ++k === n) return p.i - inicioEscena(linea, escena);
    return 0;
  };
};

// muelle suave que arranca en el segundo `at`
export const useMuelle = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (at: number, damping = 16, mass = 0.7) => spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass, stiffness: 140 } });
};
export const entra = (p: number, dy = 40): React.CSSProperties => ({ opacity: Math.min(1, p * 1.4), translate: `0px ${(1 - p) * dy}px` });
