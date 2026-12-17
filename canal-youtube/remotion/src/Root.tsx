import { Composition, Folder } from "remotion";
import { Short001, duracionShort001 } from "./Short001";
import { ShortPlantilla, duracionShort } from "./plantilla/ShortPlantilla";
import { PRUEBAS, VIDEOS } from "./videos";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {VIDEOS.map((v) => (
        <Composition
          key={v.id}
          id={v.id}
          component={ShortPlantilla}
          durationInFrames={duracionShort(v.linea, 30)}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ voz: "", datos: v.datos, linea: v.linea }}
        />
      ))}
      <Folder name="Pruebas">
        {PRUEBAS.map((v) => (
          <Composition
            key={v.id}
            id={v.id}
            component={ShortPlantilla}
            durationInFrames={duracionShort(v.linea, 30)}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ voz: "", datos: v.datos, linea: v.linea }}
          />
        ))}
        <Composition
          id="Short001Pixel"
          component={Short001}
          durationInFrames={duracionShort001(30)}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ voz: "", logo: "" }}
        />
      </Folder>
    </>
  );
};
