// Lista de Shorts. Para añadir uno: crea src/videos/NNN-slug/ con video.json y linea-de-tiempo.json
// (copia la de motor/tiempos.py) y añade aquí una línea. No hace falta tocar componentes.
import { DatosVideo } from "../plantilla/tipos";
import { Linea } from "../plantilla/tiempo";
import datos001 from "./001-respuestas-genericas/video.json";
import linea001 from "./001-respuestas-genericas/linea-de-tiempo.json";

export type Video = { id: string; datos: DatosVideo; linea: Linea };

import datos002 from "./002-frase-preguntas/video.json";
import linea002 from "./002-frase-preguntas/linea-de-tiempo.json";
import datos003 from "./003-que-es-una-skill/video.json";
import linea003 from "./003-que-es-una-skill/linea-de-tiempo.json";
import datos004 from "./004-duelo-correo/video.json";
import linea004 from "./004-duelo-correo/linea-de-tiempo.json";
import datos005 from "./005-cita-inventada/video.json";
import linea005 from "./005-cita-inventada/linea-de-tiempo.json";
import datosNov from "./pruebas/novedad/video.json";
import lineaNov from "./pruebas/novedad/linea-de-tiempo.json";
import datosDue from "./pruebas/duelo/video.json";
import lineaDue from "./pruebas/duelo/linea-de-tiempo.json";
import datosErr from "./pruebas/error/video.json";
import lineaErr from "./pruebas/error/linea-de-tiempo.json";
import datosCas from "./pruebas/caso-real/video.json";
import lineaCas from "./pruebas/caso-real/linea-de-tiempo.json";

export const VIDEOS: Video[] = [
  { id: "Short001", datos: datos001 as unknown as DatosVideo, linea: linea001 as Linea },
  { id: "Short002", datos: datos002 as unknown as DatosVideo, linea: linea002 as Linea },
  { id: "Short003", datos: datos003 as unknown as DatosVideo, linea: linea003 as Linea },
  { id: "Short004", datos: datos004 as unknown as DatosVideo, linea: linea004 as Linea },
  { id: "Short005", datos: datos005 as unknown as DatosVideo, linea: linea005 as Linea },
];

// Muestras para revisar el diseño de las tarjetas (datos de ejemplo; no se publican)
export const PRUEBAS: Video[] = [
  { id: "PruebaNovedad", datos: datosNov as unknown as DatosVideo, linea: lineaNov as Linea },
  { id: "PruebaDuelo", datos: datosDue as unknown as DatosVideo, linea: lineaDue as Linea },
  { id: "PruebaError", datos: datosErr as unknown as DatosVideo, linea: lineaErr as Linea },
  { id: "PruebaCasoReal", datos: datosCas as unknown as DatosVideo, linea: lineaCas as Linea },
];
