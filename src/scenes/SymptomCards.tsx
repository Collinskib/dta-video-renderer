import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, FadeSlide, Card } from "../lib/atoms";

const ICONS: Record<string, string> = {
  gauge: "◔", speed: "↯", terminal: "▮▶", cart: "◈", key: "⚿",
  chip: "▣", memory: "▤", disk: "◫", pipe: "≋", globe: "◍",
};

/** Scene 3 — five symptom cards deal in, then the counter-card. */
export const SymptomCards: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const cards: { icon: string; label: string; sub: string }[] = params.cards ?? [];
  const counterIn = spring({
    frame: frame - Math.round(durationInFrames * 0.74), fps, config: springs.gentle,
  });

  return (
    <AbsoluteFill>
      <Backdrop />
      <ChapterTag index={3} title="When you need one" />
      <div style={{
        position: "absolute", inset: "120px 100px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26,
        alignContent: "center",
      }}>
        {cards.map((c, i) => {
          const s = spring({ frame: frame - 8 - i * 14, fps, config: springs.snappy });
          return (
            <div key={i} style={{
              opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [46, 0])}px) rotate(${interpolate(s, [0, 1], [i % 2 ? 1.5 : -1.5, 0])}deg)`,
              gridColumn: i === cards.length - 1 && cards.length % 2 ? "span 2" : undefined,
            }}>
              <Card style={{ display: "flex", gap: 22, alignItems: "center", padding: "24px 30px" }}>
                <span style={{
                  width: 62, height: 62, borderRadius: 16, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 32, color: theme.accent,
                  background: `${theme.accent}14`, border: `1px solid ${theme.accent}44`,
                }}>
                  {ICONS[c.icon] ?? "◆"}
                </span>
                <div>
                  <div style={{ fontFamily: theme.font, fontSize: 30, fontWeight: 750, color: theme.ink }}>
                    {c.label}
                  </div>
                  <div style={{ fontFamily: theme.font, fontSize: 22, color: theme.dim, marginTop: 5 }}>
                    {c.sub}
                  </div>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
      {/* counter-card */}
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center",
        opacity: counterIn,
        transform: `translateY(${interpolate(counterIn, [0, 1], [30, 0])}px)`,
      }}>
        <div style={{
          fontFamily: theme.font, fontSize: 33, fontWeight: 750, color: theme.good,
          background: `${theme.good}0f`, border: `1.5px solid ${theme.good}55`,
          borderRadius: 16, padding: "22px 44px",
          boxShadow: `0 18px 60px ${theme.good}22`,
        }}>
          {params.counterCard ?? "None of this is you? Stay on shared hosting."}
        </div>
      </div>
    </AbsoluteFill>
  );
};
