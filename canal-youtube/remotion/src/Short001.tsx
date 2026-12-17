// Short 001 · «Tu IA escribe correos genéricos» — vertical 9:16, estilo pixel con los colores de la marca.
// Todo se sincroniza con la voz a través de src/videos/001-respuestas-genericas/linea-de-tiempo.json (lo genera motor/tiempos.py).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import { C, Sprite, SPR, FondoDespacho, FondoAzotea, Rayos } from "./pixel/arte";
import { Caja, Chip, Dialogo, Escribe, Hud, Linea, aparece, clamp, fuente, palabra, paso, pop, prog, snap, useT } from "./pixel/ui";
import datos from "./videos/001-respuestas-genericas/linea-de-tiempo.json";

loadFont({ family: "Pixelify", url: staticFile("fuentes/pixelify-sans-400.woff2"), weight: "400" });
loadFont({ family: "Pixelify", url: staticFile("fuentes/pixelify-sans-700.woff2"), weight: "700" });
loadFont({ family: "Silk", url: staticFile("fuentes/silkscreen-400.woff2"), weight: "400" });
loadFont({ family: "Silk", url: staticFile("fuentes/silkscreen-700.woff2"), weight: "700" });

const LINEA = datos as unknown as Linea;
const w = (escena: number, p: string, n = 1) => palabra(LINEA, escena, p, n);

const abs = (left: number, top: number, extra?: React.CSSProperties): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
// sacudida de cámara a saltos durante d segundos
const sacude = (t: number, at: number, d = 0.3, f = 16) => (t >= at && t < at + d ? `${(Math.floor(t * 30) % 2 ? 1 : -1) * f}px ${(Math.floor(t * 30) % 3 - 1) * f * 0.5}px` : "0px 0px");
const salto = (t: number, at: number, d = 0.5, alto = 1) => {
  const p = clamp((t - at) / d);
  return snap(Math.sin(p * Math.PI) * alto);
};
const brilla = (t: number) => (Math.floor(t * 4) % 2 ? 1 : 0.85);

// ---------- piezas ----------
const Monitor: React.FC<{ x: number; y: number; ancho: number; alto: number; claro?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, ancho, alto, claro, children, style }) => (
  <div style={abs(x, y, { width: ancho, height: alto, background: C.tinta, padding: 18, boxShadow: `14px 14px 0 ${C.tinta}`, ...style })}>
    <div style={{ width: "100%", height: "100%", background: claro ? C.papel : C.tinta3, border: `6px solid ${claro ? C.papel2 : C.tinta4}`, padding: "26px 30px", fontFamily: fuente.pixel, color: claro ? C.tinta : C.papel2, fontSize: 40, lineHeight: 1.3, position: "relative", overflow: "hidden" }}>
      {children}
    </div>
  </div>
);

const Destellos: React.FC<{ t: number; x: number; y: number; r?: number; at: number }> = ({ t, x, y, r = 260, at }) => {
  if (t < at) return null;
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const fase = Math.floor((t - at) * 6 + i * 1.7) % 4;
        const a = (i / 6) * Math.PI * 2 + 0.4;
        return <Sprite key={i} filas={SPR.estrella} px={fase === 0 ? 8 : 6} style={{ position: "absolute", left: snap(x + Math.cos(a) * r), top: snap(y + Math.sin(a) * r * 0.8), visibility: fase === 3 ? "hidden" : "visible" }} />;
      })}
    </>
  );
};

// ---------- escenas ----------
const correoGenerico = "Estimado cliente:\nLe informamos de que hemos actualizado nuestras tarifas.\nQuedamos a su disposición.\nSaludos cordiales.";

const E1: React.FC = () => {
  const t = useT();
  const sello = w(1, "cualquiera");
  const culpa = w(1, "culpa");
  const como = w(1, "cómo");
  const triste = t >= sello;
  return (
    <AbsoluteFill style={{ translate: sacude(t, sello) }}>
      <FondoDespacho luz={0} />
      <div style={abs(0, 1100, { width: 1080, height: 40, background: "#7A4A2A", borderTop: `8px solid ${C.crema}` })} />
      <Monitor x={110} y={330} ancho={860} alto={600}>
        <div style={{ fontFamily: fuente.silk, fontSize: 26, color: C.gris, marginBottom: 18 }}>ASUNTO: ACTUALIZACIÓN</div>
        <div style={{ whiteSpace: "pre-wrap" }}><Escribe texto={correoGenerico} t={t} at={0.4} cps={38} /></div>
        <div style={abs(380, 300, { rotate: "-12deg", ...pop(t, sello) })}>
          <span style={{ display: "inline-block", fontFamily: fuente.silk, fontWeight: 700, fontSize: 64, color: C.acento, border: `10px solid ${C.acento}`, padding: "6px 20px", background: "rgba(242,238,230,0.9)" }}>GENÉRICO</span>
        </div>
      </Monitor>
      <div style={abs(470, 930, { width: 140, height: 50, background: C.tinta })} />
      <Sprite filas={triste ? SPR.azuTriste : SPR.azu} px={9} style={{ position: "absolute", left: 820, top: 1100 - 153 - salto(t, 2.2, 0.35, 40) }} />
      <div style={abs(0, 190, { width: 1080, textAlign: "center" })}>
        <div style={{ ...aparece(t, culpa), display: "inline-block" }}><Chip fondo={C.papel} size={46}>NO ES CULPA DE LA IA</Chip></div>
      </div>
      <div style={abs(0, 1000, { width: 1080, textAlign: "center", zIndex: 5 })}>
        <div style={{ ...pop(t, como), display: "inline-block", rotate: "-3deg" }}><Chip fondo={C.acento} color={C.papel} size={54}>ES CÓMO SE LO PIDES</Chip></div>
      </div>
    </AbsoluteFill>
  );
};

const LETRAS = [
  { l: "C", nombre: "CONTEXTO", desc: "Quién eres y para quién es." },
  { l: "L", nombre: "LOGRO", desc: "Qué quieres conseguir, no solo qué escribir." },
  { l: "A", nombre: "APORTACIONES", desc: "Los datos que solo tienes tú." },
  { l: "R", nombre: "REGLAS", desc: "Tono, extensión y lo que no quieres." },
  { l: "O", nombre: "OUTPUT", desc: "El formato exacto que quieres recibir." },
];

const Ficha: React.FC<{ letra: string; size: number; on?: boolean }> = ({ letra, size, on = true }) => (
  <div style={{ width: size, height: size, background: on ? C.amarillo : C.tinta3, border: `${size / 18}px solid ${C.tinta}`, boxShadow: `inset 0 0 0 ${size / 20}px ${on ? C.crema : C.tinta4}, inset -${size / 14}px -${size / 14}px 0 ${size / 20}px ${on ? C.amarillo2 : C.tinta2}, ${size / 24}px ${size / 24}px 0 ${C.tinta}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fuente.silk, fontWeight: 700, fontSize: size * 0.62, color: on ? C.tinta : C.tinta4 }}>
    {letra}
  </div>
);

const E2: React.FC = () => {
  const t = useT();
  const cinco = w(2, "cinco");
  const claro = w(2, "claro");
  const lado = 168, gap = 22, x0 = (1080 - (5 * lado + 4 * gap)) / 2;
  return (
    <AbsoluteFill>
      <FondoAzotea />
      <div style={abs(540, 760)}><Rayos t={t} size={1500} opacidad={t >= claro ? 0.4 : 0.18} /></div>
      <div style={abs(0, 330, { width: 1080, textAlign: "center" })}>
        <div style={{ ...aparece(t, 0.05), display: "inline-block" }}><Chip fondo={C.papel} size={48}>SE ARREGLA CON</Chip></div>
      </div>
      {LETRAS.map((L, i) => {
        const at = cinco + i * 0.12;
        const dy = t >= claro ? -salto(t, claro + i * 0.06, 0.3, 40) : 0;
        return (
          <div key={L.l} style={abs(x0 + i * (lado + gap), 680 + dy, aparece(t, at, 0.3, 300))}>
            <Ficha letra={L.l} size={lado} />
          </div>
        );
      })}
      <div style={abs(0, 920, { width: 1080, textAlign: "center", fontFamily: fuente.pixel, fontWeight: 700, fontSize: 150, color: C.amarillo, textShadow: `10px 10px 0 ${C.tinta}`, ...pop(t, claro), opacity: brilla(t) })}>
        «CLARO»
      </div>
    </AbsoluteFill>
  );
};

const Cuadricula: React.FC = () => (
  <AbsoluteFill style={{ background: C.tinta2, backgroundImage: `linear-gradient(${C.tinta3} 4px, transparent 4px), linear-gradient(90deg, ${C.tinta3} 4px, transparent 4px)`, backgroundSize: "96px 96px" }} />
);

const ELetra: React.FC<{ i: number }> = ({ i }) => {
  const t = useT();
  const L = LETRAS[i];
  const esc = i + 3;
  const golpe = 0.42; // Azu salta y golpea la ficha
  const nombre = w(esc, L.nombre === "OUTPUT" ? "output" : L.nombre.toLowerCase().slice(0, 5));
  const frases = LINEA.frases.filter((f) => f.escena === esc);
  const desc = frases[0].palabras.find((p) => p.p.endsWith(":"));
  const descAt = desc ? desc.f - LINEA.escenas.find((e) => e.escena === esc)!.inicio : 1.2;
  // Azu: salta desde el suelo hasta tocar la ficha, aterriza y se aparta a la izquierda
  const xAzu = t < 0.95 ? 468 : snap(468 - paso(prog(t, 0.95, 0.5), 6) * 400);
  const yAzu = 1040 - (t < 0.15 ? 0 : t < golpe ? snap(((t - 0.15) / (golpe - 0.15)) * 290) : t < 0.75 ? snap((1 - (t - golpe) / 0.33) * 290) : 0);
  const fichaY = t >= golpe && t < golpe + 0.15 ? -24 : 0;
  const moneda = prog(t, golpe, 0.6);
  return (
    <AbsoluteFill style={{ translate: sacude(t, golpe, 0.18, 10) }}>
      <Cuadricula />
      <div style={abs(540, 430)}><Rayos t={t} size={1300} opacidad={t >= golpe ? 0.3 : 0.12} /></div>
      {/* moneda que sale de la ficha */}
      {t >= golpe && moneda < 1 ? (
        <div style={abs(500, snap(240 - moneda * 220), { opacity: moneda > 0.8 ? 0 : 1 })}>
          <Sprite filas={SPR.moneda} px={10} />
          <div style={abs(90, 10, { fontFamily: fuente.silk, fontWeight: 700, fontSize: 44, color: C.amarillo, textShadow: `4px 4px 0 ${C.tinta}` })}>+1</div>
        </div>
      ) : null}
      <div style={abs(360, 250 + fichaY)}><Ficha letra={L.l} size={360} on={t >= golpe} /></div>
      <Destellos t={t} x={520} y={400} r={300} at={golpe} />
      <div style={abs(0, 660, { width: 1080, textAlign: "center", fontFamily: fuente.pixel, fontWeight: 700, fontSize: L.nombre.length > 8 ? 104 : 124, color: C.amarillo, textShadow: `8px 8px 0 ${C.tinta}`, ...aparece(t, Math.max(nombre, golpe + 0.1), 0.25, 40) })}>
        {L.nombre}
      </div>
      <div style={abs(240, 840, { width: 760, ...aparece(t, descAt, 0.25, 32) })}>
        <Caja style={{ padding: "28px 34px", fontSize: 60, lineHeight: 1.2, minHeight: 220 }}>
          <Escribe texto={L.desc} t={t} at={descAt} cps={26} />
        </Caja>
      </div>
      <Sprite filas={t > golpe - 0.27 && t < 0.75 ? SPR.azuSalto : SPR.azuFeliz} px={9} style={{ position: "absolute", left: xAzu, top: yAzu }} />
    </AbsoluteFill>
  );
};

const E8: React.FC = () => {
  const t = useT();
  const dos = w(8, "dos");
  const hoy = w(8, "hoy");
  const linea = (txt: string, marca: boolean, at: number) => (
    <div style={{ visibility: t >= at ? "visible" : "hidden" }}>
      <span style={{ background: marca && t >= at + 0.3 ? C.crema : "transparent" }}>{txt}</span>
    </div>
  );
  return (
    <AbsoluteFill>
      <Cuadricula />
      <Monitor x={90} y={210} ancho={900} alto={420} style={{ ...aparece(t, 0, 0.25) }}>
        <div style={{ fontFamily: fuente.silk, fontSize: 28, color: C.gris, marginBottom: 12 }}>ANTES</div>
        <div style={{ fontSize: 36, opacity: 0.8 }}>Estimado cliente: le informamos de que hemos actualizado nuestras tarifas…</div>
        <div style={abs(700, 190, { fontFamily: fuente.silk, fontWeight: 700, fontSize: 120, color: C.acento, ...pop(t, 0.5) })}>✗</div>
      </Monitor>
      <Monitor x={90} y={700} ancho={900} alto={560} claro style={{ ...aparece(t, dos - 0.2, 0.3, 120) }}>
        <div style={{ fontFamily: fuente.silk, fontSize: 28, color: C.acento, marginBottom: 12 }}>CON CLARO</div>
        <div style={{ fontSize: 48, lineHeight: 1.35 }}>
          {linea("Hola, Marta:", false, dos)}
          {linea("Desde marzo la sesión pasa de 40 a 45 €.", true, dos + 0.35)}
          {linea("Tu bono de 10 sesiones mantiene el precio.", true, dos + 0.7)}
          {linea("¿Te reservo el sábado?", false, dos + 1.05)}
        </div>
        <div style={abs(700, 330, { fontFamily: fuente.silk, fontWeight: 700, fontSize: 120, color: C.verde, ...pop(t, hoy) })}>✓</div>
      </Monitor>
      <div style={abs(560, 640, { zIndex: 5, rotate: "4deg", ...pop(t, dos) })}><Chip size={40}>+2 MIN</Chip></div>
      <div style={abs(0, 1190, { width: 1080, textAlign: "center", zIndex: 5 })}>
        <div style={{ ...pop(t, hoy), display: "inline-block" }}><Chip fondo={C.verde} color={C.papel} size={44}>LISTO PARA ENVIAR HOY</Chip></div>
      </div>
    </AbsoluteFill>
  );
};

const E9: React.FC = () => {
  const t = useT();
  const guarda = 0.25;
  const metodo = w(9, "método");
  const uno = w(9, "uno");
  const abre = metodo;
  const subeLibro = paso(prog(t, abre + 0.1, 0.6), 6);
  return (
    <AbsoluteFill style={{ translate: sacude(t, abre, 0.25, 12) }}>
      <FondoAzotea noche />
      <div style={abs(0, 200, { width: 1080, textAlign: "center" })}>
        <div style={{ ...pop(t, guarda), display: "inline-flex", alignItems: "center", gap: 20 }}>
          <Sprite filas={SPR.marcador} px={10} />
          <Chip fondo={C.acento} color={C.papel} size={50}>GUÁRDALO</Chip>
        </div>
      </div>
      <div style={abs(540, 900)}><Rayos t={t} size={1400} opacidad={t >= abre ? 0.35 : 0} /></div>
      {/* libro que sale del cofre */}
      {t >= abre ? (
        <div style={abs(390, snap(760 - subeLibro * 420), { textAlign: "center" })}>
          <Sprite filas={SPR.libro} px={30} />
          <div style={abs(-60, 170, { width: 420, fontFamily: fuente.silk, fontWeight: 700, fontSize: 34, color: C.papel, textAlign: "center", lineHeight: 1.15, visibility: subeLibro >= 1 ? "visible" : "hidden" })}>DOMINAR<br />CLAUDE</div>
        </div>
      ) : null}
      <Sprite filas={t >= abre ? SPR.cofreAbierto : SPR.cofre} px={22} style={{ position: "absolute", left: 364, top: 900 }} />
      <Destellos t={t} x={530} y={560} r={330} at={abre + 0.6} />
      <div style={abs(640, 660, { zIndex: 4, ...aparece(t, w(9, "capítulo"), 0.25) })}>
        <div style={{ display: "inline-block", rotate: "6deg" }}><Chip size={44}>CAPÍTULO 4</Chip></div>
      </div>
      <div style={abs(0, 1150, { width: 1080, textAlign: "center", zIndex: 4 })}>
        <div style={{ ...pop(t, uno), display: "inline-block" }}>
          <Chip fondo={C.amarillo} size={52}>CAP. 1 GRATIS · MI PERFIL</Chip>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ESCENAS: React.FC[] = [E1, E2, () => <ELetra i={0} />, () => <ELetra i={1} />, () => <ELetra i={2} />, () => <ELetra i={3} />, () => <ELetra i={4} />, E8, E9];

// Transición a bloques entre escenas
const Bloques: React.FC = () => {
  const t = useT();
  const b = LINEA.escenas.slice(1).map((e) => e.inicio).find((x) => Math.abs(t - x) < 0.2);
  if (b === undefined) return null;
  const p = (t - (b - 0.2)) / 0.4;
  const celdas: React.ReactNode[] = [];
  for (let y = 0; y < 15; y++)
    for (let x = 0; x < 9; x++) {
      const r = ((x * 37 + y * 61) % 97) / 97;
      const visible = p < 0.5 ? r < p * 2 : r > (p - 0.5) * 2;
      if (visible) celdas.push(<div key={`${x}-${y}`} style={abs(x * 120, y * 128, { width: 120, height: 128, background: (x + y) % 2 ? C.tinta : C.acento2 })} />);
    }
  return <AbsoluteFill style={{ zIndex: 40 }}>{celdas}</AbsoluteFill>;
};

const HudVivo: React.FC = () => {
  const t = useT();
  const ini = (n: number) => LINEA.escenas.find((e) => e.escena === n)!.inicio;
  const desde = ini(2);
  if (t < desde) return <Hud ep="01" />;
  const casillas = LETRAS.map((L, i) => {
    const a = ini(i + 3) + 0.42;
    const estado: "" | "on" | "hecho" = t >= ini(i + 4 <= 9 ? i + 4 : 9) ? "hecho" : t >= a ? "on" : "";
    return { letra: L.l, estado };
  });
  return <Hud ep="01" casillas={casillas} />;
};

// voz: audio en public/ (p. ej. "voz/short001.wav"). logo: tu logo pixelado en public/ (p. ej. "marca/logo-pixel.png").
export type Short001Props = { voz: string; logo: string };

export const Short001: React.FC<Short001Props> = ({ voz, logo }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: C.tinta, fontFamily: fuente.pixel }}>
      {LINEA.escenas.map((e, i) => {
        const Escena = ESCENAS[i];
        return (
          <Sequence key={e.escena} name={`Escena ${e.escena}`} from={Math.round(e.inicio * fps)} durationInFrames={Math.round((e.fin - e.inicio) * fps)}>
            <Escena />
          </Sequence>
        );
      })}
      <HudVivo />
      <Dialogo linea={LINEA} logo={logo ? staticFile(logo) : undefined} />
      <Bloques />
      {voz ? <Audio src={staticFile(voz)} /> : null}
    </AbsoluteFill>
  );
};

export const duracionShort001 = (fps: number) => Math.ceil(LINEA.duracion * fps);
