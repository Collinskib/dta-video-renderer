import React from "react";
import { Composition } from "remotion";
import { loadManifest } from "./lib/manifest";
import { Documentary } from "./Documentary";
import { Thumbnail } from "./Thumbnail";
import "@fontsource-variable/inter";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Documentary"
        component={Documentary}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
        calculateMetadata={async () => {
          const m = await loadManifest();
          return {
            durationInFrames: m.duration_frames,
            fps: m.fps,
            width: m.width,
            height: m.height,
          };
        }}
      />
      <Composition
        id="Thumbnail"
        component={Thumbnail}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={1}
      />
    </>
  );
};
