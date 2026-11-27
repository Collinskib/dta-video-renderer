import React from "react";
import {
  AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing,
} from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, FadeSlide } from "../lib/atoms";

/** Scene 1 — Nairobi dusk skyline, a laptop browser struggling to load,
 * latency counter climbing, then the question lands. */
export const HookLatency: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // latency meter sweeps 0.4 -> 8s across the scene
  const lat = interpolate(
    frame, [10, durationInFrames * 0.55], [0.4, 8.2],
    { extrapolateRight: "clamp", easing: Easing.in(Easing.quad) },
  );
  const danger = interpolate(lat, [2.5, 6], [0, 1], { extrapolateRight: "clamp" });

  // spinner rotation
  const spin = (frame * 9) % 360;

  // title card lands late in the scene
  const titleIn = spring({ frame: frame - Math.round(durationInFrames * 0.55), fps, config: springs.heavy });
  const subIn = spring({ frame: frame - Math.round(durationInFrames * 0.72), fps, config: springs.gentle });

  return (
    <AbsoluteFill>
      <Backdrop tint={theme.accent} />
      {/* skyline silhouette */}
      <svg
        viewBox="0 0 1920 300"
        style={{ position: "absolute", bottom: 0, left: 0, width: "100%", opacity: 0.55 }}
      >
        <path
          d="M0 300 L0 220 60 220 60 180 110 180 110 240 170 240 170 150 190 150 190 120 205 120 205 150 230 150 230 260 320 260 320 190 380 190 380 230 450 230 450 160 500 160 500 200 560 200 560 140 610 140 610 250 700 250 700 180 760 180 760 210 830 210 830 130 870 130 870 170 930 170 930 240 1010 240 1010 190 1080 190 1080 230 1160 230 1160 160 1220 160 1220 200 1290 200 1290 150 1350 150 1350 240 1430 240 1430 180 1500 180 1500 220 1580 220 1580 140 1640 140 1640 190 1710 190 1710 240 1790 240 1790 170 1860 170 1860 230 1920 230 1920 300 Z"
          fill="#0d1420"
        />
        <path
          d="M0 300 L0 250 80 250 80 200 140 200 140 265 240 265 240 170 300 170 300 255 390 255 390 205 460 205 460 270 560 270 560 215 640 215 640 260 740 260 740 200 810 200 810 255 900 255 900 215 980 215 980 265 1080 265 1080 205 1160 205 1160 250 1260 250 1260 215 1340 215 1340 265 1440 265 1440 205 1520 205 1520 255 1620 255 1620 210 1700 210 1700 260 1800 260 1800 220 1920 220 1920 300 Z"
          fill="#111a29"
        />
      </svg>

      {/* browser mock + latency */}
      <div
        style={{
          position: "absolute", left: 110, top: 150, width: 760,
          opacity: interpolate(titleIn, [0, 0.4], [1, 0.12], { extrapolateRight: "clamp" }),
          filter: `blur(${interpolate(titleIn, [0, 0.4], [0, 6], { extrapolateRight: "clamp" })}px)`,
          transform: `scale(${interpolate(titleIn, [0, 1], [1, 0.92])})`,
        }}
      >
        <FadeSlide>
          <div style={{
            borderRadius: 16, overflow: "hidden",
            border: `1px solid ${theme.panelEdge}`,
            boxShadow: "0 30px 80px #000000aa", background: theme.panel,
          }}>
            <div style={{
              height: 44, background: "#1b2431", display: "flex",
              alignItems: "center", gap: 9, padding: "0 18px",
            }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <span key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
              ))}
              <span style={{
                marginLeft: 16, fontFamily: theme.font, fontSize: 16,
                color: theme.faint, background: "#0d1420", padding: "6px 18px",
                borderRadius: 8, flex: 1,
              }}>
                yourbusiness.co.ke
              </span>
            </div>
            <div style={{ height: 380, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 30 }}>
              {/* spinner */}
              <div style={{
                width: 74, height: 74, borderRadius: "50%",
                border: `6px solid ${theme.panelEdge}`,
                borderTopColor: danger > 0.5 ? theme.warn : theme.accent2,
                transform: `rotate(${spin}deg)`,
              }} />
              {/* skeleton bars */}
              {[70, 88, 55].map((w, i) => (
                <div key={i} style={{
                  width: `${w}%`, height: 18, borderRadius: 8, margin: "0 40px",
                  background: `linear-gradient(90deg, ${theme.panelEdge}55, ${theme.panelEdge}, ${theme.panelEdge}55)`,
                  backgroundSize: "200% 100%",
                  backgroundPosition: `${-(frame * 1.2) % 200}% 0`,
                  opacity: 0.5,
                }} />
              ))}
            </div>
          </div>
        </FadeSlide>
      </div>

      {/* latency meter */}
      <div style={{
        position: "absolute", right: 130, top: 240, textAlign: "right",
        opacity: interpolate(titleIn, [0, 0.4], [1, 0], { extrapolateRight: "clamp" }),
      }}>
        <FadeSlide delay={8}>
          <div style={{ fontFamily: theme.font, fontSize: 24, fontWeight: 600, color: theme.faint, letterSpacing: 3, textTransform: "uppercase" }}>
            page load
          </div>
          <div style={{
            fontFamily: theme.font, fontSize: 130, fontWeight: 800,
            color: danger > 0.6 ? theme.warn : theme.ink,
            fontVariantNumeric: "tabular-nums", lineHeight: 1.05,
          }}>
            {lat.toFixed(1)}
            <span style={{ fontSize: 48, color: theme.dim }}>s</span>
          </div>
          <div style={{
            marginTop: 10, height: 8, width: 340, borderRadius: 4,
            background: theme.panelEdge, marginLeft: "auto", overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              width: `${Math.min(100, (lat / 10) * 100)}%`,
              borderRadius: 4,
              background: `linear-gradient(90deg, ${theme.accent2}, ${theme.accent}, ${theme.warn})`,
            }} />
          </div>
          <FadeSlide delay={40} style={{ marginTop: 26 }}>
            <div style={{ fontFamily: theme.font, fontSize: 26, color: theme.warn, fontWeight: 600 }}>
              visitor: gone.
            </div>
          </FadeSlide>
        </FadeSlide>
      </div>

      {/* question card */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{
          opacity: titleIn, transform: `translateY(${interpolate(titleIn, [0, 1], [60, 0])}px) scale(${interpolate(titleIn, [0, 1], [0.94, 1])})`,
          textAlign: "center", padding: "0 100px",
        }}>
          <div style={{
            fontFamily: theme.font, fontSize: 96, fontWeight: 800,
            letterSpacing: -2.5, color: theme.ink, lineHeight: 1.06,
          }}>
            Do you actually need{" "}
            <span style={{
              background: `linear-gradient(120deg, ${theme.accent}, #ffce7a)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              a VPS?
            </span>
          </div>
          <div style={{
            marginTop: 26, fontFamily: theme.font, fontSize: 34,
            color: theme.dim, opacity: subIn,
            transform: `translateY(${interpolate(subIn, [0, 1], [18, 0])}px)`,
          }}>
            {params.sub ?? "VPS hosting in Kenya, explained"}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
