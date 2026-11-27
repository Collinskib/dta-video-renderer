import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Sequence, useCurrentFrame, useVideoConfig,
  continueRender, delayRender, interpolate, staticFile,
} from "remotion";
import {
  Manifest, SceneSpec, Caption, loadManifest, loadCaptions, asset, sfxSrc,
} from "./lib/manifest";
import { theme } from "./lib/theme";
import { HookLatency } from "./scenes/HookLatency";
import { ServerSlice } from "./scenes/ServerSlice";
import { SymptomCards } from "./scenes/SymptomCards";
import { SpecGrid } from "./scenes/SpecGrid";
import { SplitCompare } from "./scenes/SplitCompare";
import { PriceBars } from "./scenes/PriceBars";
import { MapLatency } from "./scenes/MapLatency";
import { ChecklistAnim } from "./scenes/ChecklistAnim";
import { MistakeCards } from "./scenes/MistakeCards";
import { Verdict } from "./scenes/Verdict";
import { ScreenshotKenBurns, ScreenRec } from "./scenes/ScreenshotKenBurns";

const SCENE_COMPONENTS: Record<string, React.FC<{ params: any }>> = {
  hookLatency: HookLatency,
  serverSlice: ServerSlice,
  symptomCards: SymptomCards,
  specGrid: SpecGrid,
  splitCompare: SplitCompare,
  priceBars: PriceBars,
  mapLatency: MapLatency,
  checklistAnim: ChecklistAnim,
  mistakeCards: MistakeCards,
  verdict: Verdict,
  screenshotKenBurns: ScreenshotKenBurns,
  screenRec: ScreenRec,
};

const SceneSwitch: React.FC<{ scene: SceneSpec }> = ({ scene }) => {
  const Comp = SCENE_COMPONENTS[scene.type];
  if (!Comp) {
    return (
      <AbsoluteFill style={{ background: theme.bg, alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: theme.warn, fontFamily: theme.font, fontSize: 40 }}>
          Unknown scene type: {scene.type}
        </div>
      </AbsoluteFill>
    );
  }
  return <Comp params={scene.params} />;
};

/** Word-level captions bar — centered, lower third, karaoke-style highlight. */
const Captions: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cur = captions.find((c) => t >= c.start_s && t < c.end_s);
  if (!cur) return null;
  const inFade = interpolate(t - cur.start_s, [0, 0.15], [0, 1], { extrapolateRight: "clamp" });
  const outFade = interpolate(cur.end_s - t, [0, 0.15], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute", bottom: 110, left: 0, right: 0,
        display: "flex", justifyContent: "center",
        opacity: Math.min(inFade, outFade),
      }}
    >
      <div
        style={{
          maxWidth: 1400, textAlign: "center",
          fontFamily: theme.font, fontSize: 34, fontWeight: 650,
          color: theme.ink, lineHeight: 1.4, padding: "14px 34px",
          background: "#060a10d8", borderRadius: 14,
          textShadow: "0 2px 14px #000",
          border: `1px solid ${theme.panelEdge}88`,
        }}
      >
        {cur.text}
      </div>
    </div>
  );
};

/** Slim progress bar at the very bottom. */
const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{
      position: "absolute", bottom: 0, left: 0, right: 0, height: 5,
      background: "#ffffff0d",
    }}>
      <div style={{
        height: "100%", width: `${(frame / durationInFrames) * 100}%`,
        background: `linear-gradient(90deg, ${theme.accent2}, ${theme.accent})`,
      }} />
    </div>
  );
};

/** Wordmark — subtle, top-right. */
const Wordmark: React.FC = () => (
  <div style={{
    position: "absolute", top: 44, right: 56,
    fontFamily: theme.font, fontSize: 19, fontWeight: 750,
    letterSpacing: 1.8, color: theme.faint, textTransform: "uppercase",
  }}>
    Digital<span style={{ color: theme.accent }}>Tech</span>Adviser
  </div>
);

export const Documentary: React.FC = () => {
  const [handle] = useState(() => delayRender("loading manifest"));
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  useEffect(() => {
    (async () => {
      const m = await loadManifest();
      setManifest(m);
      setCaptions(await loadCaptions(m.captions));
      continueRender(handle);
    })().catch((e) => {
      console.error(e);
      continueRender(handle);
    });
  }, []);

  if (!manifest) return null;

  const music = manifest.music;
  const durS = manifest.duration_s;
  const sfxEvents = manifest.scenes.flatMap((s) =>
    (s.sfx ?? []).map((ev) => ({ ...ev, sceneStart: s.start_s })),
  );

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.font }}>
      {manifest.scenes.map((sc) => (
        <Sequence
          key={sc.id}
          from={sc.from_frame}
          durationInFrames={sc.duration_frames}
          name={sc.title}
        >
          <SceneSwitch scene={sc} />
        </Sequence>
      ))}

      {/* narration master */}
      <Audio src={asset(manifest.narration.master)} volume={1} />

      {/* music bed, ducked + faded */}
      {music ? (
        <Audio
          src={asset(music.bed)}
          volume={(f) => {
            const t = f / fps;
            const fadeIn = interpolate(t, [0, music.fade_in_s], [0, 1], { extrapolateRight: "clamp" });
            const fadeOut = interpolate(durS - t, [0, music.fade_out_s], [0, 1], { extrapolateRight: "clamp" });
            return 0.16 * Math.min(fadeIn, fadeOut);
          }}
        />
      ) : null}

      {/* scene sfx */}
      {sfxEvents.map((ev, i) => (
        <Sequence key={i} from={Math.round((ev.sceneStart + ev.at_s) * fps)} name={`sfx-${ev.id}`}>
          <Audio src={sfxSrc(ev.id)} volume={0.5} />
        </Sequence>
      ))}

      <Captions captions={captions} />
      <Progress />
      <Sequence from={0} durationInFrames={fps * 8}>
        <Wordmark />
      </Sequence>
      <Sequence from={manifest.duration_frames - fps * 10}>
        <Wordmark />
      </Sequence>
    </AbsoluteFill>
  );
};
