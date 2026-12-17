// Lista de Shorts. Para añadir uno: crea src/videos/NNN-slug/ con video.json y linea-de-tiempo.json
// (copia la de motor/tiempos.py) y añade aquí una línea. No hace falta tocar componentes.
import { DatosVideo } from "../plantilla/tipos";
import { Linea } from "../plantilla/tiempo";
import datos001 from "./001-respuestas-genericas/video.json";
import linea001 from "./001-respuestas-genericas/linea-de-tiempo.json";

export type Video = { id: string; datos: DatosVideo; linea: Linea };

export const VIDEOS: Video[] = [
  { id: "Short001", datos: datos001 as unknown as DatosVideo, linea: linea001 as Linea },
];
