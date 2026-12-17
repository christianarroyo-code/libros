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
export type EscenaCierre = {
  tipo: "cierre";
  guardar: { texto: string; palabra: string }; // el botón se pulsa poco después de esta palabra
  web?: { texto: string; sub: string; palabra: string };
  seguir?: { texto: string; sub: string; palabra: string };
};
export type Escena = EscenaCorreoAChat | EscenaInsignias | EscenaPaso | EscenaAntesDespues | EscenaCierre;

export type DatosVideo = {
  titulo: [string, string]; // la segunda línea va resaltada
  claves: string[]; // palabras de los subtítulos que van en serif azul
  listas: Record<string, Paso[]>;
  escenas: Record<string, Escena>; // la clave es el número de escena de la línea de tiempo
};
