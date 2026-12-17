import { Composition, Folder } from "remotion";
import { Short001, duracionShort001 } from "./Short001";
import { Short001Claro, duracionShort001Claro } from "./claro/Short001Claro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Short001"
        component={Short001Claro}
        durationInFrames={duracionShort001Claro(30)}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ voz: "" }}
      />
      <Folder name="Pruebas">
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
