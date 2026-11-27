import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, FadeSlide, Card } from "../lib/atoms";

/** Scene 10 — verdict headline, persona→pick rows, CTA end card. */
export const Verdict: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const personas: { who: string; pick: string }[] = params.personas ?? [];
  const ctaIn = spring({ frame: frame - Math.round(durationInFrames * 0.72), fps, config: springs.heavy });

  return (
    <AbsoluteFill>
      <Backdrop tint={theme.good} />
      <div style={{ position: "absolute", inset: "120px 140px", display: "flex", flexDirection: "column" }}>
        <FadeSlide>
          <div style={{ fontFamily: theme.font, fontSize: 58, fontWeight: 800, color: theme.ink, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 1100 }}>
            {params.answer ?? "Probably not yet — until shared runs out."}
          </div>
        </FadeSlide>
        <div style={{ marginTop: 46, display: "flex", flexDirection: "column", gap: 18, width: 1050 }}>
          {personas.map((p, i) => {
            const s = spring({ frame: frame - 18 - i * 9, fps, config: springs.snappy });
            return (
              <div key={i} style={{
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`,
                display: "flex", alignItems: "center", gap: 24,
              }}>
                <span style={{
                  fontFamily: theme.font, fontSize: 24, color: theme.dim,
                  width: 400, fontWeight: 600,
                }}>
                  {p.who}
                </span>
                <span style={{ color: theme.faint, fontSize: 24 }}>→</span>
                <span style={{
                  fontFamily: theme.font, fontSize: 27, fontWeight: 750,
                  color: theme.accent,
                }}>
                  {p.pick}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* CTA end card */}
      <div style={{
        position: "absolute", bottom: 70, left: 0, right: 0,
        display: "flex", justifyContent: "center",
        opacity: ctaIn,
        transform: `translateY(${interpolate(ctaIn, [0, 1], [40, 0])}px)`,
      }}>
        <div style={{
          fontFamily: theme.font, fontSize: 30, fontWeight: 750,
          color: theme.ink, padding: "24px 48px", borderRadius: 18,
          background: `linear-gradient(135deg, ${theme.accent}22, ${theme.accent2}18)`,
          border: `1.5px solid ${theme.accent}66`,
          boxShadow: `0 20px 70px ${theme.accent}30`,
        }}>
          {params.cta ?? "digitaltechadviser.com"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
