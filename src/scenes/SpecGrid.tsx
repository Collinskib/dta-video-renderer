import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, Card } from "../lib/atoms";

const ICONS: Record<string, string> = {
  chip: "▣", memory: "▤", disk: "◫", pipe: "≋", globe: "◍", key: "⚿",
};

/** Scene 4 — 3×2 spec grid; a spotlight sweeps card to card. */
export const SpecGrid: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const specs: { name: string; icon: string; meaning: string; enough: string }[] =
    params.specs ?? [];
  const perCard = Math.max(30, Math.floor((durationInFrames - 30) / specs.length));
  const active = Math.min(specs.length - 1, Math.floor((frame - 20) / perCard));

  return (
    <AbsoluteFill>
      <Backdrop />
      <ChapterTag index={4} title="The specs, translated" />
      <div style={{
        position: "absolute", inset: "130px 110px",
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(2, 1fr)", gap: 30,
      }}>
        {specs.map((sp, i) => {
          const s = spring({ frame: frame - 6 - i * 7, fps, config: springs.snappy });
          const isActive = i === active && frame > 20;
          const glow = isActive ? 1 : 0;
          return (
            <Card key={sp.name} accent={theme.accent} style={{
              opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [34, 0])}px) scale(${interpolate(s, [0, 1], [0.94, 1])})`,
              border: `1.5px solid ${isActive ? theme.accent : theme.panelEdge}`,
              boxShadow: isActive
                ? `0 0 0 1px ${theme.accent}66, 0 24px 60px ${theme.accent}26, 0 18px 50px #00000066`
                : "0 18px 50px #00000066",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              transition: "border-color 0.3s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{
                  width: 54, height: 54, borderRadius: 14, fontSize: 28,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: isActive ? theme.accent : theme.accent2,
                  background: `${isActive ? theme.accent : theme.accent2}14`,
                }}>
                  {ICONS[sp.icon] ?? "◆"}
                </span>
                <span style={{
                  fontFamily: theme.font, fontSize: 37, fontWeight: 800,
                  letterSpacing: -0.5, color: theme.ink,
                }}>
                  {sp.name}
                </span>
              </div>
              <div style={{
                fontFamily: theme.font, fontSize: 23, color: theme.dim,
                lineHeight: 1.42, marginTop: 14, flex: 1,
              }}>
                {sp.meaning}
              </div>
              <div style={{
                marginTop: 12, fontFamily: theme.font, fontSize: 20,
                fontWeight: 650, color: isActive ? theme.accent : theme.faint,
              }}>
                {sp.enough}
              </div>
            </Card>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
