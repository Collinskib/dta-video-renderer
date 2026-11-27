import React from "react";
import {
  AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing,
} from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, FadeSlide } from "../lib/atoms";

const rand = (seed: number) => {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
};

/** Scene 2 — one physical server: crowded shared tenants -> clean partitions. */
export const ServerSlice: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const tenants = params.tenantCount ?? 60;
  const labels: string[] = params.sliceLabels ?? ["CPU", "RAM", "NVMe", "OS"];

  // phase 1: shared tenants crowd the server; phase 2: partition
  const tSplit = Math.round(durationInFrames * 0.38);
  const split = spring({ frame: frame - tSplit, fps, config: springs.heavy });
  const r = rand(7);

  const dots = Array.from({ length: tenants }, (_, i) => ({
    x: 60 + r() * 760, y: 60 + r() * 440,
    d: Math.round(r() * 40), hue: r(),
  }));

  const slices = labels.length;

  return (
    <AbsoluteFill>
      <Backdrop />
      <ChapterTag index={2} title="What a VPS is" />
      <div style={{ position: "absolute", inset: 0, display: "flex", gap: 90, alignItems: "center", justifyContent: "center" }}>
        {/* the physical server */}
        <div style={{ position: "relative", width: 880, height: 560 }}>
          <div style={{
            position: "absolute", inset: 0, borderRadius: 24,
            background: `linear-gradient(165deg, #18222f, #0e151f)`,
            border: `1.5px solid ${theme.panelEdge}`,
            boxShadow: "0 40px 100px #000000aa",
          }}>
            {/* rack LEDs */}
            <div style={{ position: "absolute", top: 22, left: 26, display: "flex", gap: 8 }}>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} style={{
                  width: 9, height: 9, borderRadius: "50%",
                  background: theme.good,
                  opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 9 + i * 1.7)),
                }} />
              ))}
              <span style={{ marginLeft: 14, fontFamily: theme.font, fontSize: 19, color: theme.faint, letterSpacing: 2.5, fontWeight: 700 }}>
                PHYSICAL SERVER
              </span>
            </div>
          </div>

          {/* shared-hosting tenant swarm (fades at split) */}
          {dots.map((d, i) => (
            <div key={i} style={{
              position: "absolute", left: d.x, top: d.y,
              width: 13, height: 13, borderRadius: 3,
              background: d.hue > 0.85 ? theme.warn : d.hue > 0.6 ? theme.accent : theme.accent2,
              opacity: interpolate(split, [0, 0.5], [0.85, 0], { extrapolateRight: "clamp" }),
              transform: `translate(${Math.sin(frame / 12 + i) * 3}px, ${Math.cos(frame / 14 + i * 2) * 3}px)`,
            }} />
          ))}
          <div style={{
            position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center",
            opacity: interpolate(split, [0, 0.4], [1, 0], { extrapolateRight: "clamp" }),
          }}>
            <span style={{ fontFamily: theme.font, fontSize: 24, color: theme.dim, fontWeight: 600 }}>
              shared hosting — {tenants * 10}+ tenants, one pool of resources
            </span>
          </div>

          {/* partitions */}
          <div style={{
            position: "absolute", inset: "64px 30px 60px 30px",
            display: "grid", gridTemplateColumns: `repeat(${slices}, 1fr)`, gap: 16,
          }}>
            {labels.map((lab, i) => {
              const s = spring({ frame: frame - tSplit - i * 5, fps, config: springs.snappy });
              const mine = i === 0;
              return (
                <div key={lab} style={{
                  borderRadius: 14,
                  border: `1.5px solid ${mine ? theme.accent : theme.panelEdge}`,
                  background: mine
                    ? `linear-gradient(160deg, ${theme.accent}26, #141c28cc)`
                    : "#121a26cc",
                  boxShadow: mine ? `0 0 40px ${theme.accent}44` : "none",
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px) scale(${interpolate(s, [0, 1], [0.9, 1])})`,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12,
                }}>
                  <span style={{
                    fontFamily: theme.font, fontSize: 21, fontWeight: 800,
                    letterSpacing: 2, color: mine ? theme.accent : theme.dim,
                  }}>
                    VPS {i + 1}
                  </span>
                  {labels.map((l) => (
                    <span key={l} style={{
                      fontFamily: theme.font, fontSize: 15.5, fontWeight: 600,
                      color: mine ? theme.ink : theme.faint,
                      background: mine ? "#ffffff0e" : "#ffffff06",
                      padding: "5px 14px", borderRadius: 7,
                    }}>
                      {l} ✓
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
          <div style={{
            position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center",
            opacity: interpolate(split, [0.6, 1], [0, 1], { extrapolateRight: "clamp" }),
          }}>
            <span style={{ fontFamily: theme.font, fontSize: 24, color: theme.accent, fontWeight: 700 }}>
              isolated compartments — guaranteed resources, your own OS
            </span>
          </div>
        </div>

        {/* side caption */}
        <div style={{ width: 420 }}>
          <FadeSlide delay={6}>
            <div style={{ fontFamily: theme.font, fontSize: 52, fontWeight: 800, color: theme.ink, lineHeight: 1.12, letterSpacing: -1 }}>
              One machine.<br />Many private<br />servers.
            </div>
          </FadeSlide>
          <FadeSlide delay={tSplit}>
            <div style={{ marginTop: 26, fontFamily: theme.font, fontSize: 25, color: theme.dim, lineHeight: 1.5 }}>
              {params.caption ?? "Your own slice — CPU, memory, storage and OS reserved for you alone."}
            </div>
          </FadeSlide>
        </div>
      </div>
    </AbsoluteFill>
  );
};
