import React from "react";
import {
  AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile,
} from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, FadeSlide, BrowserShot } from "../lib/atoms";

interface Plan {
  provider: string; ksh: number; note: string; specs: string; shot?: string;
}

/** Scene 6 — animated KSh price bars + real provider screenshots + warnings. */
export const PriceBars: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const plans: Plan[] = params.plans ?? [];
  const intl: { name: string; price: string }[] = params.intl ?? [];
  const warnings: string[] = params.warnings ?? [];
  const max = Math.max(...plans.map((p) => p.ksh), 1);

  const warnAt = Math.round(durationInFrames * 0.7);
  const shotIdx = Math.min(
    plans.filter((p) => p.shot).length - 1,
    Math.floor(frame / 110),
  );
  const shots = plans.filter((p) => p.shot);
  const curShot = shots[Math.max(0, Math.min(shotIdx, shots.length - 1))];

  return (
    <AbsoluteFill>
      <Backdrop tint={theme.accent} />
      <ChapterTag index={6} title="Kenya prices" />
      <div style={{ position: "absolute", top: 128, left: 100, right: 100, display: "flex", gap: 60 }}>
        {/* bars */}
        <div style={{ flex: 1.15, display: "flex", flexDirection: "column", gap: 20 }}>
          <FadeSlide>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <span style={{ fontFamily: theme.font, fontSize: 40, fontWeight: 800, color: theme.ink }}>
                What it costs
              </span>
              <span style={{
                fontFamily: theme.font, fontSize: 19, fontWeight: 650,
                color: theme.good, background: `${theme.good}14`,
                border: `1px solid ${theme.good}44`, borderRadius: 999,
                padding: "4px 14px",
              }}>
                ✓ {params.verified ?? "verified"}
              </span>
            </div>
          </FadeSlide>
          {plans.map((p, i) => {
            const s = spring({ frame: frame - 10 - i * 10, fps, config: springs.snappy });
            const w = (p.ksh / max) * 100;
            return (
              <div key={p.provider} style={{ opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-30, 0])}px)` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: theme.font, fontSize: 24, fontWeight: 700, color: theme.ink }}>
                    {p.provider}
                  </span>
                  <span style={{
                    fontFamily: theme.font, fontSize: 26, fontWeight: 800,
                    color: theme.accent, fontVariantNumeric: "tabular-nums",
                  }}>
                    KSh {Math.round(p.ksh * s).toLocaleString()}
                    <span style={{ fontSize: 17, color: theme.faint, fontWeight: 600 }}>/mo</span>
                  </span>
                </div>
                <div style={{ marginTop: 6, height: 30, borderRadius: 8, background: theme.panel, border: `1px solid ${theme.panelEdge}`, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${w * s}%`,
                    borderRadius: 8,
                    background: `linear-gradient(90deg, ${theme.accent2}, ${theme.accent})`,
                    boxShadow: `0 0 18px ${theme.accent}55`,
                  }} />
                </div>
                <div style={{ marginTop: 4, fontFamily: theme.font, fontSize: 17.5, color: theme.faint }}>
                  {p.specs} · {p.note}
                </div>
              </div>
            );
          })}
          {/* international footnote */}
          <FadeSlide delay={Math.round(durationInFrames * 0.55)} style={{ marginTop: 10, display: "flex", gap: 14 }}>
            {intl.map((x) => (
              <span key={x.name} style={{
                fontFamily: theme.font, fontSize: 20, color: theme.dim,
                border: `1px dashed ${theme.panelEdge}`, borderRadius: 10,
                padding: "8px 16px",
              }}>
                {x.name} {x.price}
              </span>
            ))}
          </FadeSlide>
        </div>

        {/* real screenshot (Ken Burns) */}
        <div style={{ flex: 0.85, paddingTop: 66 }}>
          {curShot ? (
            <BrowserShot
              key={curShot.shot}
              src={staticFile(`assets/${curShot.shot}`)}
              zoom={[1.06, 1.18]}
              panY={[0, -6]}
              style={{ height: 430 }}
            />
          ) : null}
          <div style={{
            marginTop: 14, textAlign: "center", fontFamily: theme.font,
            fontSize: 18, color: theme.faint,
          }}>
            {curShot ? `${curShot.provider} — actual pricing page` : ""}
          </div>
        </div>
      </div>

      {/* warning strip */}
      <div style={{
        position: "absolute", bottom: 60, left: 0, right: 0,
        display: "flex", justifyContent: "center", gap: 22,
      }}>
        {warnings.map((w, i) => {
          const s = spring({ frame: frame - warnAt - i * 10, fps, config: springs.snappy });
          return (
            <div key={i} style={{
              opacity: s, transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
              fontFamily: theme.font, fontSize: 22, fontWeight: 650,
              color: theme.warn, background: `${theme.warn}10`,
              border: `1.5px solid ${theme.warn}55`, borderRadius: 14,
              padding: "14px 26px", display: "flex", gap: 12, alignItems: "center",
            }}>
              <span>⚠</span> {w}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
