import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { theme } from "./theme";

/** Cinematic backdrop: deep gradient + vignette + faint grain + edge glow. */
export const Backdrop: React.FC<{ tint?: string }> = ({ tint = theme.accent2 }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 300], [0, 6], { extrapolateRight: "extend" });
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(120% 90% at ${18 + drift}% 8%, #131c2b 0%, ${theme.bg} 55%, #05070b 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(55% 40% at 82% 88%, ${tint}14 0%, transparent 70%)`,
        }}
      />
      {/* fine grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(#ffffff06 1px, transparent 1px), linear-gradient(90deg, #ffffff06 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(80% 80% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(80% 80% at 50% 45%, black 30%, transparent 100%)",
        }}
      />
      {/* vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 120% at 50% 50%, transparent 55%, #000000a8 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const FadeSlide: React.FC<{
  delay?: number;
  from?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, from = 26, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: springsFor() });
  const op = interpolate(s, [0, 1], [0, 1]);
  const y = interpolate(s, [0, 1], [from, 0]);
  return (
    <div style={{ opacity: op, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

import { springs } from "./theme";
const springsFor = () => ({ damping: 26, stiffness: 120, mass: 0.9 });

export const Card: React.FC<{
  style?: React.CSSProperties;
  accent?: string;
  children: React.ReactNode;
}> = ({ style, accent = theme.accent2, children }) => (
  <div
    style={{
      background: `linear-gradient(160deg, ${theme.panel}f2, ${theme.panel}c8)`,
      border: `1px solid ${theme.panelEdge}`,
      borderRadius: 18,
      boxShadow: `0 18px 50px #00000066, inset 0 1px 0 #ffffff10, 0 0 0 1px ${accent}08`,
      padding: "28px 32px",
      color: theme.ink,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Chip: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = theme.accent,
}) => (
  <span
    style={{
      display: "inline-block",
      padding: "7px 16px",
      borderRadius: 999,
      fontSize: 22,
      fontWeight: 650,
      letterSpacing: 0.4,
      color,
      background: `${color}18`,
      border: `1px solid ${color}55`,
      fontFamily: theme.font,
    }}
  >
    {children}
  </span>
);

/** Small scene chapter tag, top-left. */
export const ChapterTag: React.FC<{ index: number; title: string }> = ({
  index,
  title,
}) => (
  <FadeSlide
    style={{ position: "absolute", top: 44, left: 56, display: "flex", gap: 14, alignItems: "center" }}
  >
    <span
      style={{
        fontFamily: theme.font,
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: 2.4,
        color: theme.faint,
        textTransform: "uppercase",
      }}
    >
      {String(index).padStart(2, "0")}
    </span>
    <span
      style={{
        width: 34,
        height: 1.5,
        background: theme.faint,
        display: "inline-block",
      }}
    />
    <span
      style={{
        fontFamily: theme.font,
        fontSize: 19,
        fontWeight: 650,
        letterSpacing: 1.6,
        color: theme.dim,
        textTransform: "uppercase",
      }}
    >
      {title}
    </span>
  </FadeSlide>
);

/** Ken Burns wrapper for screenshots inside a mock browser frame. */
export const BrowserShot: React.FC<{
  src: string;
  zoom?: [number, number];
  panY?: [number, number];
  highlight?: { top: string; left: string; width: string; height: string; color?: string };
  style?: React.CSSProperties;
}> = ({ src, zoom = [1.0, 1.12], panY = [0, -4], highlight, style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const z = interpolate(frame, [0, durationInFrames], zoom, {
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, durationInFrames], panY, {
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        borderRadius: 14,
        overflow: "hidden",
        border: `1px solid ${theme.panelEdge}`,
        boxShadow: "0 24px 60px #00000088",
        background: "#fff",
        position: "relative",
        ...style,
      }}
    >
      {/* browser chrome */}
      <div
        style={{
          height: 34,
          background: "#20262f",
          display: "flex",
          alignItems: "center",
          gap: 7,
          padding: "0 14px",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: ["#ff5f57", "#febc2e", "#28c840"][i],
            }}
          />
        ))}
      </div>
      <div style={{ overflow: "hidden", position: "relative" }}>
        <img
          src={src}
          style={{
            width: "100%",
            display: "block",
            transform: `scale(${z}) translateY(${y}px)`,
            transformOrigin: "50% 20%",
          }}
        />
        {highlight ? (
          <div
            style={{
              position: "absolute",
              border: `3px solid ${highlight.color ?? theme.accent}`,
              borderRadius: 8,
              boxShadow: `0 0 0 4px ${highlight.color ?? theme.accent}33, 0 0 30px ${highlight.color ?? theme.accent}66`,
              top: highlight.top,
              left: highlight.left,
              width: highlight.width,
              height: highlight.height,
            }}
          />
        ) : null}
      </div>
    </div>
  );
};
