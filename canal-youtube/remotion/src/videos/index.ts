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
import datos004 from "./004-revisar-correo/video.json";
import linea004 from "./004-revisar-correo/linea-de-tiempo.json";
import datos005 from "./005-cita-inventada/video.json";
import linea005 from "./005-cita-inventada/linea-de-tiempo.json";
import datos006 from "./006-gemini-agente/video.json";
import linea006 from "./006-gemini-agente/linea-de-tiempo.json";
import datos007 from "./007-pantalla-perfil/video.json";
import linea007 from "./007-pantalla-perfil/linea-de-tiempo.json";
import datos008 from "./008-primera-skill/video.json";
import linea008 from "./008-primera-skill/linea-de-tiempo.json";
import datos009 from "./009-pdf-sin-inventar/video.json";
import linea009 from "./009-pdf-sin-inventar/linea-de-tiempo.json";
import datos010 from "./010-facturas-tabla/video.json";
import linea010 from "./010-facturas-tabla/linea-de-tiempo.json";
import datos101 from "./101-cinco-skills/video.json";
import linea101 from "./101-cinco-skills/linea-de-tiempo.json";
import datos102 from "./102-plantilla-perfil/video.json";
import linea102 from "./102-plantilla-perfil/linea-de-tiempo.json";
import datos103 from "./103-primera-skill/video.json";
import linea103 from "./103-primera-skill/linea-de-tiempo.json";
import datos104 from "./104-siete-prompts/video.json";
import linea104 from "./104-siete-prompts/linea-de-tiempo.json";
import datos105 from "./105-facturas-gestoria/video.json";
import linea105 from "./105-facturas-gestoria/linea-de-tiempo.json";
import datos106 from "./106-skill-resenas/video.json";
import linea106 from "./106-skill-resenas/linea-de-tiempo.json";
import datos107 from "./107-cuatro-frases/video.json";
import linea107 from "./107-cuatro-frases/linea-de-tiempo.json";
import datos108 from "./108-skill-tono/video.json";
import linea108 from "./108-skill-tono/linea-de-tiempo.json";
import datos109 from "./109-skills-marketing/video.json";
import linea109 from "./109-skills-marketing/linea-de-tiempo.json";
import datos110 from "./110-calendario-instagram/video.json";
import linea110 from "./110-calendario-instagram/linea-de-tiempo.json";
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
  { id: "Short006", datos: datos006 as unknown as DatosVideo, linea: linea006 as Linea },
  { id: "Short007", datos: datos007 as unknown as DatosVideo, linea: linea007 as Linea },
  { id: "Short008", datos: datos008 as unknown as DatosVideo, linea: linea008 as Linea },
  { id: "Short009", datos: datos009 as unknown as DatosVideo, linea: linea009 as Linea },
  { id: "Short010", datos: datos010 as unknown as DatosVideo, linea: linea010 as Linea },
  { id: "Short101", datos: datos101 as unknown as DatosVideo, linea: linea101 as Linea },
  { id: "Short102", datos: datos102 as unknown as DatosVideo, linea: linea102 as Linea },
  { id: "Short103", datos: datos103 as unknown as DatosVideo, linea: linea103 as Linea },
  { id: "Short104", datos: datos104 as unknown as DatosVideo, linea: linea104 as Linea },
  { id: "Short105", datos: datos105 as unknown as DatosVideo, linea: linea105 as Linea },
  { id: "Short106", datos: datos106 as unknown as DatosVideo, linea: linea106 as Linea },
  { id: "Short107", datos: datos107 as unknown as DatosVideo, linea: linea107 as Linea },
  { id: "Short108", datos: datos108 as unknown as DatosVideo, linea: linea108 as Linea },
  { id: "Short109", datos: datos109 as unknown as DatosVideo, linea: linea109 as Linea },
  { id: "Short110", datos: datos110 as unknown as DatosVideo, linea: linea110 as Linea },
];

// Muestras para revisar el diseño de las tarjetas (datos de ejemplo; no se publican)
export const PRUEBAS: Video[] = [
  { id: "PruebaNovedad", datos: datosNov as unknown as DatosVideo, linea: lineaNov as Linea },
  { id: "PruebaDuelo", datos: datosDue as unknown as DatosVideo, linea: lineaDue as Linea },
  { id: "PruebaError", datos: datosErr as unknown as DatosVideo, linea: lineaErr as Linea },
  { id: "PruebaCasoReal", datos: datosCas as unknown as DatosVideo, linea: lineaCas as Linea },
];
