import { Composition } from "remotion";
import { Short001, duracionShort001 } from "./Short001";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Short001"
        component={Short001}
        durationInFrames={duracionShort001(30)}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ voz: "", logo: "" }}
      />
    </>
  );
};
