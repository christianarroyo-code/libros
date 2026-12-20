// Forma del archivo de datos de cada vídeo (src/videos/NNN-slug/video.json).
// Los momentos se marcan con una «palabra» de la voz: la animación arranca cuando suena.

export type Paso = { l: string; nombre: string; color: string; ej: string };

export type EscenaCorreoAChat = {
  tipo: "correo-a-chat";
  correo: { para: string; asunto: string; texto: string; empieza?: number; cps?: number };
  sello: { texto: string; palabra: string };
  cambio: string; // palabra en la que el correo deja paso al chat
  chat: { titulo: string; mensaje: string; aviso: string; palabraAviso: string };
};
export type EscenaInsignias = {
  tipo: "insignias";
  etiqueta: string;
  lista: string;
  palabra: string; // entran las insignias
  nombre: string;
  palabraNombre: string;
};
export type EscenaPaso = { tipo: "paso"; etiqueta: string; lista: string; paso: number };
export type EscenaAntesDespues = {
  tipo: "antes-despues";
  antes: { titulo: string; texto: string; chip: string };
  despues: { titulo: string; palabra: string; lineas: { texto: string; marca?: boolean }[]; chip: string };
  final: { texto: string; palabra: string };
};
// Momento de la voz: la animación arranca `retraso` segundos después de que suene `palabra`
export type Momento = { palabra: string; retraso?: number };
export type EscenaCierre = {
  tipo: "cierre";
  // botón principal, que se pulsa poco después de su palabra: guardar, seguir, comentar o compartir
  accion: { tipo: "guardar" | "seguir" | "comentar" | "compartir"; texto: string } & Momento;
  web?: { texto: string; sub: string } & Momento;
  seguir?: { texto: string; sub: string } & Momento;
};
// Novedad · titular con fecha, qué hace y si funciona en España
export type EscenaNovedad = {
  tipo: "novedad";
  ia: string; // ChatGPT, Claude o Gemini (sin logotipos)
  fecha: string; // fecha del anuncio oficial, p. ej. «14 dic 2026»
  titular: string;
  puntos: { texto: string; palabra: string }[]; // hasta 3
  paises?: { lista: string[]; palabra: string };
  espana: { estado: "si" | "no"; texto: string; palabra: string };
};
// Duelo · la misma prueba en las tres IA, con marcador
export type EscenaDuelo = {
  tipo: "duelo";
  encargo: string;
  columnas: { nombre: string; color: string; respuesta: string }[]; // 3 columnas
  criterios: { nombre: string; puntos: number[]; palabra: string }[]; // puntos de 0 a 3, uno por columna
  marcador: { palabra: string };
  ocultarNombres?: boolean; // columnas «Respuesta 1, 2, 3» y en gris hasta el marcador: el público apuesta antes de saber cuál es cuál
  ficha: string; // modelo, plan y fecha de cada prueba (obligatorio: los duelos son reales)
};
// Error o caso real · documento con texto o tabla, sello y nota final
export type EscenaDocumento = {
  tipo: "documento";
  titulo: string;
  texto?: string;
  tabla?: { columnas: string[]; filas: string[][]; marcar?: number[]; palabra: string; palabraMarcar?: string };
  sello?: { texto: string; color: string; palabra: string };
  nota?: { texto: string; palabra: string };
};
// Chat · mensajes que aparecen uno a uno (tuyos a la derecha, de la IA a la izquierda)
export type EscenaChat = {
  tipo: "chat";
  titulo: string;
  mensajes: ({ de: "tu" | "ia"; texto: string; resaltar?: string } & Momento)[];
};
export type Escena = EscenaChat | EscenaNovedad | EscenaDuelo | EscenaDocumento | EscenaCorreoAChat | EscenaInsignias | EscenaPaso | EscenaAntesDespues | EscenaCierre;

export type DatosVideo = {
  titulo: [string, string]; // la segunda línea va resaltada
  claves: string[]; // palabras de los subtítulos que van en serif azul
  listas: Record<string, Paso[]>;
  escenas: Record<string, Escena>; // la clave es el número de escena de la línea de tiempo
};
