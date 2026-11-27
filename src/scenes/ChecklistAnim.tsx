import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, FadeSlide, Card } from "../lib/atoms";

/** Scene 8 — security/maintenance checklist ticking off in a terminal card. */
export const ChecklistAnim: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const items: string[] = params.items ?? [];
  const per = Math.max(9, Math.floor((durationInFrames * 0.62) / items.length));
  const ruleIn = spring({ frame: frame - Math.round(durationInFrames * 0.76), fps, config: springs.heavy });

  return (
    <AbsoluteFill>
      <Backdrop tint={theme.warn} />
      <ChapterTag index={8} title="The work nobody advertises" />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 80 }}>
        <Card accent={theme.accent2} style={{ width: 760, padding: 0, overflow: "hidden" }}>
          <div style={{
            height: 48, background: "#12181f", display: "flex",
            alignItems: "center", gap: 9, padding: "0 20px",
            borderBottom: `1px solid ${theme.panelEdge}`,
          }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
            ))}
            <span style={{ marginLeft: 14, fontFamily: "ui-monospace, monospace", fontSize: 17, color: theme.faint }}>
              root@your-new-vps:~
            </span>
          </div>
          <div style={{ padding: "26px 34px", fontFamily: "ui-monospace, monospace" }}>
            <div style={{ fontSize: 21, color: theme.faint, marginBottom: 16 }}>
              # {params.title ?? "first-run checklist"}
            </div>
            {items.map((it, i) => {
              const s = spring({ frame: frame - 12 - i * per, fps, config: springs.snappy });
              const done = frame > 12 + i * per + 10;
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "9px 0", opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [20, 0])}px)`,
                }}>
                  <span style={{
                    width: 26, height: 26, borderRadius: 7, flexShrink: 0,
                    border: `2px solid ${done ? theme.good : theme.panelEdge}`,
                    color: theme.good, fontSize: 17, fontWeight: 800,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: done ? `${theme.good}18` : "transparent",
                  }}>
                    {done ? "✓" : ""}
                  </span>
                  <span style={{ fontSize: 24, color: done ? theme.ink : theme.dim }}>
                    {it}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
        <div style={{ width: 560 }}>
          <FadeSlide delay={14}>
            <div style={{ fontFamily: theme.font, fontSize: 40, fontWeight: 800, color: theme.ink, lineHeight: 1.25 }}>
              {params.note ?? `"We take backups" ≠ "you can restore them"`}
            </div>
          </FadeSlide>
          <div style={{
            marginTop: 34, opacity: ruleIn,
            transform: `translateY(${interpolate(ruleIn, [0, 1], [26, 0])}px)`,
          }}>
            <div style={{
              fontFamily: theme.font, fontSize: 31, fontWeight: 800,
              color: theme.accent, lineHeight: 1.35,
              borderLeft: `4px solid ${theme.accent}`, paddingLeft: 24,
            }}>
              {params.rule ?? "Your own backups > provider's backups"}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
