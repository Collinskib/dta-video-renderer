import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, FadeSlide } from "../lib/atoms";

/** Scene 5 — managed vs unmanaged split comparison. */
export const SplitCompare: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const L = params.left ?? {}, R = params.right ?? {};

  const lIn = spring({ frame, fps, config: springs.gentle });
  const rIn = spring({ frame: frame - 10, fps, config: springs.gentle });
  const itemsT0 = Math.round(durationInFrames * 0.22);

  const Panel: React.FC<{
    side: typeof L; x: number; progress: number; color: string; delay: number;
  }> = ({ side, x, progress, color, delay }) => (
    <div style={{
      width: 780,
      transform: `translateX(${interpolate(progress, [0, 1], [x, 0])}px)`,
      opacity: progress,
    }}>
      <div style={{
        borderRadius: 22, overflow: "hidden",
        border: `1.5px solid ${color}55`,
        background: "linear-gradient(170deg, #141c28f0, #0f1620d8)",
        boxShadow: `0 30px 80px #00000099, 0 0 60px ${color}14`,
      }}>
        <div style={{
          padding: "30px 38px", borderBottom: `1px solid ${theme.panelEdge}`,
          background: `${color}0c`,
        }}>
          <div style={{ fontFamily: theme.font, fontSize: 44, fontWeight: 800, color, letterSpacing: 0.5 }}>
            {side.title}
          </div>
          <div style={{ fontFamily: theme.font, fontSize: 24, color: theme.dim, marginTop: 6 }}>
            {side.tagline}
          </div>
        </div>
        <div style={{ padding: "26px 38px" }}>
          {(side.items ?? []).map((it: string, i: number) => {
            const s = spring({ frame: frame - itemsT0 - i * 6 - delay, fps, config: springs.snappy });
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 16,
                padding: "10px 0", opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [18, 0])}px)`,
              }}>
                <span style={{ color, fontSize: 24, width: 30 }}>→</span>
                <span style={{ fontFamily: theme.font, fontSize: 27, color: theme.ink }}>{it}</span>
              </div>
            );
          })}
          <div style={{
            marginTop: 24, fontFamily: theme.font, fontSize: 26,
            fontWeight: 750, color,
          }}>
            {side.price}
          </div>
          <div style={{ marginTop: 8, fontFamily: theme.font, fontSize: 21, color: theme.faint, lineHeight: 1.45 }}>
            {side.note}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill>
      <Backdrop />
      <ChapterTag index={5} title="Managed vs unmanaged" />
      <div style={{
        position: "absolute", inset: "140px 90px",
        display: "flex", gap: 60, justifyContent: "center", alignItems: "flex-start",
      }}>
        <Panel side={L} x={-140} progress={lIn} color={theme.warn} delay={0} />
        <div style={{
          alignSelf: "center", fontFamily: theme.font, fontSize: 40,
          fontWeight: 800, color: theme.faint,
          opacity: Math.min(lIn, rIn),
        }}>
          VS
        </div>
        <Panel side={R} x={140} progress={rIn} color={theme.good} delay={8} />
      </div>
    </AbsoluteFill>
  );
};
