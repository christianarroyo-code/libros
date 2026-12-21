// Plantilla de Short vertical (1080×1920, 30 fps) en el estilo «claro».
// Título fijo arriba, tarjeta oscura con borde de luz que explica cada idea y subtítulos palabra a palabra.
// Cada vídeo es solo datos: src/videos/NNN-slug/video.json (textos y escenas) + linea-de-tiempo.json (motor/tiempos.py).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { K } from "./estilo";
import { Tarjeta, Titulo } from "./piezas";
import { Subtitulos } from "./Subtitulos";
import { Linea, LineaProvider, useLinea, useT } from "./tiempo";
import { DatosVideo, Escena } from "./tipos";
import { CorreoAChat } from "./escenas/CorreoAChat";
import { Insignias } from "./escenas/Insignias";
import { PasoLista } from "./escenas/PasoLista";
import { AntesDespues } from "./escenas/AntesDespues";
import { Cierre } from "./escenas/Cierre";
import { Novedad } from "./escenas/Novedad";
import { Duelo } from "./escenas/Duelo";
import { Documento } from "./escenas/Documento";
import { Chat } from "./escenas/Chat";

// Tipos de escena que ocupan la pantalla entera (fondo oscuro); el resto va dentro de la tarjeta, bajo el título
const PANTALLA_COMPLETA = new Set<Escena["tipo"]>(["insignias", "cierre"]);

const Contenido: React.FC<{ n: number; e: Escena; datos: DatosVideo }> = ({ n, e, datos }) => {
  switch (e.tipo) {
    case "correo-a-chat": return <CorreoAChat n={n} d={e} />;
    case "insignias": return <Insignias n={n} d={e} lista={datos.listas[e.lista]} titulo={n === 1 ? datos.titulo : undefined} />;
    case "paso": return <PasoLista n={n} d={e} lista={datos.listas[e.lista]} />;
    case "antes-despues": return <AntesDespues n={n} d={e} />;
    case "cierre": return <Cierre n={n} d={e} />;
    case "novedad": return <Novedad n={n} d={e} />;
    case "duelo": return <Duelo n={n} d={e} />;
    case "documento": return <Documento n={n} d={e} />;
    case "chat": return <Chat n={n} d={e} />;
  }
};

export type ShortProps = { voz: string; datos: DatosVideo; linea: Linea };

const Short: React.FC<{ voz: string; datos: DatosVideo }> = ({ voz, datos }) => {
  const { fps } = useVideoConfig();
  const t = useT();
  const linea = useLinea();
  const ultima = linea.escenas[linea.escenas.length - 1].escena;
  const escena = linea.escenas.find((e) => t >= e.inicio && t < e.fin)?.escena ?? ultima;
  const completa = (n: number) => { const e = datos.escenas[String(n)]; return !e || PANTALLA_COMPLETA.has(e.tipo); };
  const oscuro = completa(escena);
  const tramos = linea.escenas.map((e) => ({ ...e, from: Math.round(e.inicio * fps), dur: Math.round((e.fin - e.inicio) * fps) }));
  const conDatos = tramos.filter((e) => datos.escenas[String(e.escena)]);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 35%, #FFFFFF 0%, ${K.papel} 70%, #E6E0D4 100%)` }}>
      {!oscuro ? (
        <>
          <Titulo linea1={datos.titulo[0]} linea2={datos.titulo[1]} />
          <Tarjeta style={{ left: 60, top: 400, width: 960, height: 790 }}>
            {conDatos.filter((e) => !completa(e.escena)).map((e) => (
              <Sequence key={e.escena} from={e.from} durationInFrames={e.dur} layout="none" name={`Tarjeta ${e.escena}`}>
                <Contenido n={e.escena} e={datos.escenas[String(e.escena)]} datos={datos} />
              </Sequence>
            ))}
          </Tarjeta>
        </>
      ) : null}
      {conDatos.filter((e) => completa(e.escena)).map((e) => (
        <Sequence key={e.escena} from={e.from} durationInFrames={e.dur} name={`Pantalla ${e.escena}`}>
          <Contenido n={e.escena} e={datos.escenas[String(e.escena)]} datos={datos} />
        </Sequence>
      ))}
      <Subtitulos top={oscuro ? 1210 : 1250} oscuro={oscuro} claves={datos.claves} />
      {voz ? <Audio src={staticFile(voz)} /> : null}
    </AbsoluteFill>
  );
};

export const ShortPlantilla: React.FC<ShortProps> = ({ voz, datos, linea }) => (
  <LineaProvider linea={linea}>
    <Short voz={voz} datos={datos} />
  </LineaProvider>
);

export const duracionShort = (linea: Linea, fps: number) => Math.ceil(linea.duracion * fps);
