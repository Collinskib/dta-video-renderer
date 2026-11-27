import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, Card } from "../lib/atoms";

/** Scene 9 — five mistake cards dealt in; an AVOID stamp slams each one. */
export const MistakeCards: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const mistakes: string[] = params.mistakes ?? [];
  const per = Math.max(14, Math.floor((durationInFrames - 40) / mistakes.length));

  return (
    <AbsoluteFill>
      <Backdrop tint={theme.warn} />
      <ChapterTag index={9} title="Beginner mistakes" />
      <div style={{
        position: "absolute", inset: "150px 130px",
        display: "flex", flexDirection: "column", gap: 20, justifyContent: "center",
      }}>
        {mistakes.map((m, i) => {
          const s = spring({ frame: frame - 8 - i * per, fps, config: springs.snappy });
          const stamp = spring({ frame: frame - 8 - i * per - 8, fps, config: { damping: 12, stiffness: 300, mass: 0.6 } });
          return (
            <div key={i} style={{
              opacity: s,
              transform: `translateX(${interpolate(s, [0, 1], [i % 2 ? 60 : -60, 0])}px)`,
              marginLeft: i % 2 ? 90 : 0, marginRight: i % 2 ? 0 : 90,
            }}>
              <Card style={{
                display: "flex", alignItems: "center", gap: 22,
                padding: "18px 28px", position: "relative", overflow: "visible",
              }}>
                <span style={{
                  fontFamily: theme.font, fontSize: 40, fontWeight: 800,
                  color: theme.faint, width: 56, flexShrink: 0,
                }}>
                  {i + 1}
                </span>
                <span style={{
                  fontFamily: theme.font, fontSize: 26.5, color: theme.ink,
                  fontWeight: 600, lineHeight: 1.35, flex: 1,
                }}>
                  {m}
                </span>
                <span style={{
                  fontFamily: theme.font, fontSize: 19, fontWeight: 900,
                  letterSpacing: 2.5, color: theme.warn,
                  border: `3px solid ${theme.warn}`, borderRadius: 8,
                  padding: "6px 16px",
                  transform: `rotate(-7deg) scale(${interpolate(stamp, [0, 0.7, 1], [2.2, 0.9, 1])})`,
                  opacity: stamp,
                }}>
                  AVOID
                </span>
              </Card>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
