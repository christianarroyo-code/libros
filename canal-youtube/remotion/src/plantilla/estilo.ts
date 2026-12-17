// Estilo común de los Shorts: fuentes y colores de la marca.
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fuentes guardadas en public/fuentes (no dependen de internet al renderizar)
export const SANS = "Inter";
export const SERIF = "Playfair Display";
for (const peso of ["500", "600", "700", "800"]) loadFont({ family: SANS, url: staticFile(`fuentes/inter-latin-${peso}-normal.woff2`), weight: peso });
for (const peso of ["700", "800"]) loadFont({ family: SERIF, url: staticFile(`fuentes/playfair-display-latin-${peso}-italic.woff2`), weight: peso, style: "italic" });

// Colores de la marca
export const K = {
  azul: "#1230E6", azulLuz: "#5B74FF", azulSuave: "#E8ECFF", terracota: "#D9532B", amarillo: "#FFC24B",
  tinta: "#1D1A17", papel: "#F2EEE6", gris: "#8A8FA3", rojo: "#E5484D", verde: "#22A861",
  noche: "#0D1224", noche2: "#151B33",
};

// Nombre de color de la marca («azulLuz», «amarillo»…) o un color CSS directo («#A77BFF»)
export const color = (c: string) => (c in K ? K[c as keyof typeof K] : c);
