// Short 001 · versión «tarjeta animada» (sin salir a cámara).
// Título fijo arriba, tarjeta oscura con borde de luz que explica cada idea, y subtítulos grandes palabra a palabra.
// Todo se sincroniza con la voz a través de src/datos/short001.json (lo genera motor/tiempos.py).
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import datos from "../datos/short001.json";

// Fuentes guardadas en public/fuentes (no dependen de internet al renderizar)
const SANS = "Inter";
const SERIF = "Playfair Display";
for (const peso of ["500", "600", "700", "800"]) loadFont({ family: SANS, url: staticFile(`fuentes/inter-latin-${peso}-normal.woff2`), weight: peso });
for (const peso of ["700", "800"]) loadFont({ family: SERIF, url: staticFile(`fuentes/playfair-display-latin-${peso}-italic.woff2`), weight: peso, style: "italic" });

type Palabra = { p: string; i: number; f: number };
type Frase = { escena: number; texto: string; inicio: number; fin: number; palabras: Palabra[] };
type Linea = { duracion: number; escenas: { escena: number; inicio: number; fin: number }[]; frases: Frase[] };
const LINEA = datos as unknown as Linea;

// Colores de la marca
export const K = {
  azul: "#1230E6", azulLuz: "#5B74FF", azulSuave: "#E8ECFF", terracota: "#D9532B", amarillo: "#FFC24B",
  tinta: "#1D1A17", papel: "#F2EEE6", gris: "#8A8FA3", rojo: "#E5484D", verde: "#22A861",
  noche: "#0D1224", noche2: "#151B33",
};

// ---------- tiempo ----------
const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
const inicioEscena = (n: number) => LINEA.escenas.find((e) => e.escena === n)!.inicio;
const limpia = (s: string) => s.toLowerCase().replace(/[^a-z0-9áéíóúüñ]/g, "");
// segundo (relativo a la escena) en que suena la n-ésima palabra que empieza por `pal`
const w = (escena: number, pal: string, n = 1) => {
  let k = 0;
  for (const f of LINEA.frases.filter((x) => x.escena === escena))
    for (const p of f.palabras) if (limpia(p.p).startsWith(limpia(pal)) && ++k === n) return p.i - inicioEscena(escena);
  return 0;
};
// muelle suave que arranca en el segundo `at`
const useMuelle = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (at: number, damping = 16, mass = 0.7) => spring({ frame: frame - Math.round(at * fps), fps, config: { damping, mass, stiffness: 140 } });
};
const entra = (p: number, dy = 40): React.CSSProperties => ({ opacity: Math.min(1, p * 1.4), translate: `0px ${(1 - p) * dy}px` });

// ---------- piezas comunes ----------
const Logo: React.FC<{ blanco?: boolean; alto?: number; style?: React.CSSProperties }> = ({ blanco, alto = 44, style }) => (
  <Img src={staticFile(blanco ? "marca/logo-blanco.png" : "marca/logo.png")} style={{ height: alto, ...style }} />
);

const Titulo: React.FC = () => (
  <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 66, color: K.tinta, letterSpacing: -1.5, lineHeight: 1.05 }}>Tu IA escribe correos</div>
    <div style={{ marginTop: 10, background: K.azul, padding: "2px 26px 10px", borderRadius: 6 }}>
      <span style={{ fontFamily: SERIF, fontWeight: 800, fontStyle: "italic", fontSize: 80, color: "white", lineHeight: 1.1 }}>como un robot</span>
    </div>
    <div style={{ marginTop: 26, width: 900, height: 3, background: `linear-gradient(90deg, transparent, ${K.azul}33, transparent)` }} />
  </div>
);

// Tarjeta oscura con una franja de luz que recorre el borde
const Tarjeta: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; clara?: boolean }> = ({ children, style, clara }) => {
  const t = useT();
  const ang = (t * 70) % 360;
  return (
    <div style={{ position: "absolute", borderRadius: 40, padding: 5, background: `conic-gradient(from ${ang}deg, ${K.azulLuz}33 0deg, ${K.azulLuz} 40deg, #A77BFF 70deg, ${K.azulLuz}33 110deg, ${K.azulLuz}22 180deg, ${K.terracota} 230deg, ${K.azulLuz}22 270deg)`, boxShadow: `0 0 60px ${K.azulLuz}55, 0 30px 80px rgba(13,18,36,0.35)`, ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 36, overflow: "hidden", position: "relative",
        background: clara ? "#FBFAF7" : `radial-gradient(120% 80% at 30% 0%, #1E2650 0%, ${K.noche2} 45%, ${K.noche} 100%)` }}>
        {children}
      </div>
    </div>
  );
};

// Ventana de aplicación (correo / chat) dentro de la tarjeta
const Ventana: React.FC<{ titulo: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ titulo, children, style }) => (
  <div style={{ background: "#1A2140", border: "2px solid #2C3666", borderRadius: 26, overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.35)", ...style }}>
    <div style={{ height: 64, display: "flex", alignItems: "center", gap: 12, padding: "0 26px", borderBottom: "2px solid #2C3666", background: "#202950" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
      <span style={{ flex: 1, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#AEB6D8", marginRight: 70 }}>{titulo}</span>
    </div>
    <div style={{ padding: "26px 32px" }}>{children}</div>
  </div>
);

const Escribe: React.FC<{ texto: string; t: number; at: number; cps?: number }> = ({ texto, t, at, cps = 40 }) => {
  const n = Math.floor(Math.max(0, Math.min(texto.length, (t - at) * cps)));
  const cursor = t >= at && (n < texto.length || Math.floor(t * 2) % 2 === 0);
  return (
    <>
      {texto.slice(0, n)}
      {cursor ? <span style={{ display: "inline-block", width: 3, height: "1em", background: K.azulLuz, verticalAlign: "-0.15em", marginLeft: 2 }} /> : null}
    </>
  );
};

const Chip: React.FC<{ children: React.ReactNode; fondo?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, fondo = K.azul, color = "white", size = 30, style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: SANS, fontWeight: 700, fontSize: size, padding: `${size * 0.32}px ${size * 0.7}px`, borderRadius: 999, background: fondo, color, whiteSpace: "nowrap", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", ...style }}>
    {children}
  </span>
);

const Linea2: React.FC<{ ancho: string; color?: string }> = ({ ancho, color = "#36406E" }) => (
  <div style={{ width: ancho, height: 18, borderRadius: 9, background: color, margin: "14px 0" }} />
);

// ---------- escenas ----------
const correoGenerico = "Estimado cliente:\nLe informamos de que hemos actualizado nuestras tarifas. Quedamos a su disposición para cualquier consulta.\nSaludos cordiales.";

const E1: React.FC = () => {
  const t = useT();
  const m = useMuelle();
  const sello = w(1, "cualquiera");
  const cambio = w(1, "no");
  const como = w(1, "cómo");
  const a = 1 - m(cambio - 0.1, 200);
  const b = m(cambio, 18);
  return (
    <>
      {/* correo genérico */}
      <div style={{ position: "absolute", inset: 0, padding: 50, opacity: a, scale: `${0.96 + 0.04 * a}` }}>
        <div style={entra(m(0))}>
          <Ventana titulo="Nuevo mensaje">
            <div style={{ fontFamily: SANS, fontSize: 28, color: "#8E97C2", borderBottom: "2px solid #2C3666", paddingBottom: 14 }}>Para: <span style={{ color: "#D7DCF5" }}>todos los pacientes</span></div>
            <div style={{ fontFamily: SANS, fontSize: 28, color: "#8E97C2", borderBottom: "2px solid #2C3666", padding: "14px 0" }}>Asunto: <span style={{ color: "#D7DCF5" }}>Actualización de tarifas</span></div>
            <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 38, lineHeight: 1.45, color: "#E9ECFA", whiteSpace: "pre-wrap", minHeight: 330, paddingTop: 20 }}>
              <Escribe texto={correoGenerico} t={t} at={0.5} cps={46} />
            </div>
          </Ventana>
        </div>
        <div style={{ position: "absolute", left: 330, top: 430, rotate: "-10deg", scale: `${interpolate(m(sello, 12), [0, 1], [2.4, 1])}`, opacity: m(sello, 30) }}>
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 84, color: K.rojo, border: `8px solid ${K.rojo}`, borderRadius: 18, padding: "4px 26px", letterSpacing: 4, background: "rgba(229,72,77,0.08)" }}>GENÉRICO</span>
        </div>
      </div>
      {/* el problema: el encargo */}
      <div style={{ position: "absolute", inset: 0, padding: 50, opacity: b, scale: `${0.94 + 0.06 * b}` }}>
        <Ventana titulo="Chat con tu IA">
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <div style={{ background: K.azul, color: "white", fontFamily: SANS, fontWeight: 600, fontSize: 40, padding: "22px 30px", borderRadius: "30px 30px 8px 30px", maxWidth: 640,
              outline: t >= como ? `5px solid ${K.rojo}` : "none", outlineOffset: 8 }}>
              Escríbeme un correo para subir precios
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26, ...entra(m(como), 20) }}>
            <Chip fondo={K.rojo} size={30}>Solo 6 palabras. Sin contexto.</Chip>
          </div>
          <div style={{ marginTop: 40, background: "#232C55", borderRadius: "30px 30px 30px 8px", padding: "20px 30px", width: 600 }}>
            <Linea2 ancho="90%" /><Linea2 ancho="75%" /><Linea2 ancho="82%" /><Linea2 ancho="40%" />
          </div>
        </Ventana>
      </div>
    </>
  );
};

const LETRAS = [
  { l: "C", nombre: "Contexto", color: K.azulLuz, ej: "Soy fisio en Castellón y escribo a mis 300 pacientes." },
  { l: "L", nombre: "Logro", color: "#A77BFF", ej: "Que entiendan la subida y no se vayan a otra clínica." },
  { l: "A", nombre: "Aportaciones", color: K.amarillo, ej: "La sesión pasa de 40 € a 45 € en marzo. Los bonos ya pagados mantienen el precio." },
  { l: "R", nombre: "Reglas", color: K.terracota, ej: "Tono cercano, máximo 120 palabras y sin sonar a disculpa." },
  { l: "O", nombre: "Output", color: K.verde, ej: "Asunto y correo listos para pegar en Gmail." },
];

const Insignia: React.FC<{ l: string; color: string; size: number; hecha?: boolean }> = ({ l, color, size, hecha }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.28, background: hecha ? `${color}33` : color, border: hecha ? `3px solid ${color}` : "none", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: size * 0.56, color: hecha ? color : K.noche, flex: "none" }}>
    {l}
  </div>
);

// Pantalla oscura a toda página (para los momentos clave)
const PantallaOscura: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(70% 45% at 50% 40%, #12324A 0%, #0A1626 55%, #05080F 100%)` }}>{children}</AbsoluteFill>
);

const E2: React.FC = () => {
  const m = useMuelle();
  const cinco = w(2, "cinco");
  const claro = w(2, "claro");
  return (
    <PantallaOscura>
      <Tarjeta clara style={{ left: 110, top: 560, width: 860, height: 540 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 64 }}>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: "#6B7088", marginBottom: 40 }}>EL MÉTODO</div>
          <div style={{ display: "flex", gap: 22 }}>
            {LETRAS.map((L, i) => {
              const p = m(cinco + i * 0.1, 11);
              return <div key={L.l} style={{ scale: `${p}`, rotate: `${(1 - p) * -20}deg` }}><Insignia l={L.l} color={L.color} size={130} /></div>;
            })}
          </div>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 76, color: K.tinta, marginTop: 44, ...entra(m(claro), 30) }}>«claro»</div>
        </div>
      </Tarjeta>
    </PantallaOscura>
  );
};

const ELetra: React.FC<{ i: number }> = ({ i }) => {
  const t = useT();
  const m = useMuelle();
  const esc = i + 3;
  const frase = LINEA.frases.find((f) => f.escena === esc)!;
  const dosPuntos = frase.palabras.find((p) => p.p.endsWith(":"));
  const ejAt = dosPuntos ? dosPuntos.f - inicioEscena(esc) : 1;
  return (
    <div style={{ position: "absolute", inset: 0, padding: "44px 46px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: "#AEB6D8", letterSpacing: 3 }}>TU PROMPT</span>
        <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 28, color: "#6E78A8" }}>{i + 1}/5</span>
      </div>
      {LETRAS.map((L, k) => {
        if (k > i) return <div key={L.l} style={{ height: 96, marginBottom: 14, borderRadius: 24, border: "2px dashed #2C3666" }} />;
        const activa = k === i;
        const p = activa ? m(0.05, 14) : 1;
        return (
          <div key={L.l} style={{ marginBottom: 14, borderRadius: 24, padding: activa ? "26px 28px" : "18px 24px", background: activa ? `${L.color}22` : "#1A2140", border: `3px solid ${activa ? L.color : "#2C3666"}`,
            boxShadow: activa ? `0 0 40px ${L.color}44` : "none", ...entra(p, 30) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Insignia l={L.l} color={L.color} size={activa ? 84 : 56} hecha={!activa} />
              <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: activa ? 54 : 34, color: activa ? "white" : "#C9CFEA", flex: 1 }}>{L.nombre}</span>
              {!activa ? <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: K.verde }}>✓</span> : null}
            </div>
            {activa ? (
              <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 40, lineHeight: 1.35, color: "#E9ECFA", marginTop: 20, minHeight: 108 }}>
                <Escribe texto={L.ej} t={t} at={ejAt} cps={38} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

const E8: React.FC = () => {
  const t = useT();
  const m = useMuelle();
  const dos = w(8, "dos");
  const hoy = w(8, "hoy");
  const linea = (txt: string, at: number, marca?: boolean) => (
    <div style={{ ...entra(m(at, 18), 14), marginBottom: 6 }}>
      <span style={{ background: marca && t > at + 0.3 ? `${K.amarillo}55` : "transparent", borderRadius: 6, padding: "0 4px" }}>{txt}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, padding: 44, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ position: "relative", ...entra(m(0), 20) }}>
        <Ventana titulo="Antes" style={{ opacity: 0.75 }}>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 32, lineHeight: 1.4, color: "#AEB6D8" }}>Estimado cliente: le informamos de que hemos actualizado nuestras tarifas…</div>
        </Ventana>
        <div style={{ position: "absolute", right: 26, top: -24, scale: `${m(0.4, 10)}` }}><Chip fondo={K.rojo} size={34}>✗ Genérico</Chip></div>
      </div>
      <div style={{ position: "relative", ...entra(m(dos - 0.15, 16), 60) }}>
        <Ventana titulo="Con CLARO" style={{ background: "#FBFAF7", border: `3px solid ${K.azulLuz}` }}>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 36, lineHeight: 1.4, color: K.tinta }}>
            {linea("Hola, Marta:", dos)}
            {linea("Desde marzo la sesión pasa de 40 € a 45 €.", dos + 0.35, true)}
            {linea("Tu bono de 10 sesiones mantiene su precio.", dos + 0.7, true)}
            {linea("¿Te reservo el sábado de siempre?", dos + 1.05)}
          </div>
        </Ventana>
        <div style={{ position: "absolute", right: 26, top: -24, scale: `${m(dos, 10)}` }}><Chip fondo={K.amarillo} color={K.tinta} size={34}>+2 minutos</Chip></div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", scale: `${m(hoy, 10)}` }}><Chip fondo={K.verde} size={42}>✓ Listo para enviar hoy</Chip></div>
    </div>
  );
};

const Libro: React.FC<{ giro: number }> = ({ giro }) => (
  <div style={{ perspective: 1400 }}>
    <div style={{ width: 330, height: 460, rotate: `y ${giro}deg`, transformStyle: "preserve-3d", borderRadius: "8px 18px 18px 8px", background: `linear-gradient(135deg, ${K.azul} 0%, #0B1C8C 100%)`,
      boxShadow: `-14px 0 0 #0A1770 inset, 0 40px 80px rgba(0,0,0,0.55), 0 0 90px ${K.azulLuz}66`, padding: "60px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ width: 70, height: 8, background: K.amarillo, borderRadius: 4, marginBottom: 30 }} />
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 64, color: "white", lineHeight: 1.0 }}>Dominar<br />Claude</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, color: "#C9D2FF", marginTop: 20 }}>La IA como tu equipo de trabajo</div>
      </div>
      <Logo blanco alto={30} />
    </div>
  </div>
);

const E9: React.FC = () => {
  const m = useMuelle();
  const metodo = w(9, "método");
  const capitulo = w(9, "capítulo");
  const uno = w(9, "uno");
  const g = m(0, 14);
  const libro = m(metodo, 14);
  return (
    <PantallaOscura>
      {/* guárdalo */}
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", scale: `${g}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: "white", borderRadius: 999, padding: "20px 44px", boxShadow: `0 0 60px ${K.azulLuz}66` }}>
          <svg width="44" height="56" viewBox="0 0 22 28"><path d="M2 2h18v24l-9-6-9 6z" fill={K.azul} /></svg>
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, color: K.tinta }}>Guárdalo</span>
        </div>
      </div>
      {/* el libro */}
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: libro, translate: `0px ${(1 - libro) * 120}px` }}>
        <Libro giro={interpolate(libro, [0, 1], [-50, -16])} />
      </div>
      <div style={{ position: "absolute", top: 560, left: 690, rotate: "6deg", scale: `${m(capitulo, 10)}` }}><Chip fondo={K.amarillo} color={K.tinta} size={36}>Capítulo 4</Chip></div>
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", ...entra(m(uno, 14), 40) }}>
        <div style={{ background: "white", borderRadius: 30, padding: "26px 50px", textAlign: "center", boxShadow: `0 0 70px ${K.azulLuz}77` }}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 64, color: K.azul }}>Capítulo 1 gratis</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 34, color: K.tinta, marginTop: 6 }}>en el enlace de mi perfil</div>
        </div>
      </div>
    </PantallaOscura>
  );
};

// ---------- subtítulos ----------
const CLAVE = new Set(["cualquiera", "culpa", "pides", "cinco", "letras", "claro", "contexto", "logro", "aportaciones", "reglas", "output", "formato", "hoy", "guárdalo", "libro", "gratis", "tú"]);
type Trozo = { palabras: Palabra[]; i: number; f: number };
const TROZOS: Trozo[] = (() => {
  const out: Trozo[] = [];
  for (const fr of LINEA.frases) {
    let actual: Palabra[] = [];
    fr.palabras.forEach((p, k) => {
      actual.push(p);
      const corte = /[.,:;?!…]$/.test(p.p) || actual.length >= 3 || k === fr.palabras.length - 1;
      if (corte) { out.push({ palabras: actual, i: actual[0].i, f: actual[actual.length - 1].f }); actual = []; }
    });
  }
  return out;
})();

const Subtitulos: React.FC<{ top: number; oscuro: boolean }> = ({ top, oscuro }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const k = TROZOS.findIndex((x, j) => t >= x.i - 0.02 && t < (TROZOS[j + 1]?.i ?? x.f + 0.6) && t < x.f + 0.6);
  if (k < 0) return null;
  const tr = TROZOS[k];
  const p = spring({ frame: frame - Math.round(tr.i * fps), fps, config: { damping: 14, mass: 0.5, stiffness: 200 } });
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", scale: `${0.85 + 0.15 * p}`, opacity: Math.min(1, p * 2) }}>
      {tr.palabras.map((pp, j) => {
        const clave = CLAVE.has(limpia(pp.p));
        return (
          <span key={j} style={clave
            ? { fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, fontSize: 84, color: oscuro ? "#9DB0FF" : K.azul }
            : { fontFamily: SANS, fontWeight: 800, fontSize: 68, color: oscuro ? "white" : K.tinta, letterSpacing: -1 }}>
            {pp.p}{j < tr.palabras.length - 1 ? " " : ""}
          </span>
        );
      })}
    </div>
  );
};

// ---------- composición ----------
const CLARAS = new Set([1, 3, 4, 5, 6, 7, 8]); // escenas con título + tarjeta sobre fondo claro
const CONTENIDO: Record<number, React.FC> = {
  1: E1, 3: () => <ELetra i={0} />, 4: () => <ELetra i={1} />, 5: () => <ELetra i={2} />, 6: () => <ELetra i={3} />, 7: () => <ELetra i={4} />, 8: E8,
};
const OSCURAS: Record<number, React.FC> = { 2: E2, 9: E9 };

export type Short001ClaroProps = { voz: string };

export const Short001Claro: React.FC<Short001ClaroProps> = ({ voz }) => {
  const { fps } = useVideoConfig();
  const t = useT();
  const escena = LINEA.escenas.find((e) => t >= e.inicio && t < e.fin)?.escena ?? 9;
  const oscuro = !CLARAS.has(escena);
  const tramos = LINEA.escenas.map((e) => ({ ...e, from: Math.round(e.inicio * fps), dur: Math.round((e.fin - e.inicio) * fps) }));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 35%, #FFFFFF 0%, ${K.papel} 70%, #E6E0D4 100%)` }}>
      {!oscuro ? (
        <>
          <Titulo />
          <Tarjeta style={{ left: 60, top: 400, width: 960, height: 790 }}>
            {tramos.filter((e) => CONTENIDO[e.escena]).map((e) => {
              const C = CONTENIDO[e.escena];
              return <Sequence key={e.escena} from={e.from} durationInFrames={e.dur} layout="none" name={`Tarjeta ${e.escena}`}><C /></Sequence>;
            })}
          </Tarjeta>
        </>
      ) : null}
      {tramos.filter((e) => OSCURAS[e.escena]).map((e) => {
        const C = OSCURAS[e.escena];
        return <Sequence key={e.escena} from={e.from} durationInFrames={e.dur} name={`Pantalla ${e.escena}`}><C /></Sequence>;
      })}
      <Subtitulos top={oscuro ? 1210 : 1250} oscuro={oscuro} />
      {voz ? <Audio src={staticFile(voz)} /> : null}
    </AbsoluteFill>
  );
};

export const duracionShort001Claro = (fps: number) => Math.ceil(LINEA.duracion * fps);
