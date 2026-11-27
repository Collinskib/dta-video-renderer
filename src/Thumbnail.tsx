import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, continueRender, delayRender,
} from "remotion";
import { loadManifest, Manifest } from "./lib/manifest";
import { theme } from "./lib/theme";
import { Backdrop } from "./lib/atoms";

/** 1920x1080 YouTube thumbnail still. */
export const Thumbnail: React.FC = () => {
  const [handle] = useState(() => delayRender("manifest"));
  const [m, setM] = useState<Manifest | null>(null);
  useEffect(() => {
    loadManifest().then(setM).finally(() => continueRender(handle));
  }, []);
  if (!m) return null;
  return (
    <AbsoluteFill>
      <Backdrop tint={theme.accent} />
      <div style={{ position: "absolute", inset: 0, padding: 90, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{
          fontFamily: theme.font, fontSize: 34, fontWeight: 800,
          letterSpacing: 5, color: theme.accent2, textTransform: "uppercase",
        }}>
          Kenya · Hosting Guide
        </div>
        <div style={{
          marginTop: 26, fontFamily: theme.font, fontSize: 118,
          fontWeight: 850, letterSpacing: -3, lineHeight: 0.98, color: theme.ink,
        }}>
          VPS Hosting
          <br />
          <span style={{
            background: `linear-gradient(120deg, ${theme.accent}, #ffce7a)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Do you need it?
          </span>
        </div>
        <div style={{ marginTop: 34, display: "flex", gap: 18, alignItems: "center" }}>
          <span style={{
            fontFamily: theme.font, fontSize: 34, fontWeight: 800,
            color: theme.good, background: `${theme.good}14`,
            border: `2px solid ${theme.good}55`, borderRadius: 14,
            padding: "10px 24px",
          }}>
            KSh 480–3,280/mo
          </span>
          <span style={{
            fontFamily: theme.font, fontSize: 26, fontWeight: 650,
            color: theme.dim,
          }}>
            verified Nov 2026
          </span>
        </div>
        <div style={{
          marginTop: 60, fontFamily: theme.font, fontSize: 24,
          fontWeight: 750, letterSpacing: 2, color: theme.faint,
          textTransform: "uppercase",
        }}>
          Digital<span style={{ color: theme.accent }}>Tech</span>Adviser
        </div>
      </div>
    </AbsoluteFill>
  );
};
