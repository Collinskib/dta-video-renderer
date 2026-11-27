import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { Backdrop, ChapterTag, BrowserShot, FadeSlide } from "../lib/atoms";
import { theme } from "../lib/theme";

/** Generic scene: real screenshot in a browser frame, slow camera pan/zoom. */
export const ScreenshotKenBurns: React.FC<{ params: any }> = ({ params }) => (
  <AbsoluteFill>
    <Backdrop />
    {params.chapter ? <ChapterTag index={params.index ?? 0} title={params.chapter} /> : null}
    <div style={{ position: "absolute", inset: "140px 120px", display: "flex", gap: 60, alignItems: "center" }}>
      <div style={{ flex: 1.35 }}>
        <BrowserShot
          src={staticFile(`assets/${params.shot}`)}
          zoom={params.zoom ?? [1.02, 1.16]}
          panY={params.panY ?? [0, -6]}
          highlight={params.highlight}
          style={{ height: 720 }}
        />
      </div>
      <div style={{ flex: 0.65 }}>
        <FadeSlide delay={10}>
          <div style={{ fontFamily: theme.font, fontSize: 34, fontWeight: 750, color: theme.ink, lineHeight: 1.35 }}>
            {params.caption ?? ""}
          </div>
        </FadeSlide>
      </div>
    </div>
  </AbsoluteFill>
);

/** Generic scene: real screen recording played inside a browser frame. */
export const ScreenRec: React.FC<{ params: any }> = ({ params }) => (
  <AbsoluteFill>
    <Backdrop />
    {params.chapter ? <ChapterTag index={params.index ?? 0} title={params.chapter} /> : null}
    <div style={{ position: "absolute", inset: "140px 120px", display: "flex", gap: 60, alignItems: "center" }}>
      <div style={{ flex: 1.35 }}>
        <div style={{
          borderRadius: 14, overflow: "hidden",
          border: `1px solid ${theme.panelEdge}`,
          boxShadow: "0 24px 60px #00000088", height: 720, background: "#000",
        }}>
          <div style={{ height: 34, background: "#20262f", display: "flex", alignItems: "center", gap: 7, padding: "0 14px" }}>
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: ["#ff5f57", "#febc2e", "#28c840"][i] }} />
            ))}
          </div>
          <OffthreadVideo src={staticFile(`assets/${params.rec}`)} style={{ width: "100%", height: 686, objectFit: "cover" }} muted />
        </div>
      </div>
      <div style={{ flex: 0.65 }}>
        <FadeSlide delay={10}>
          <div style={{ fontFamily: theme.font, fontSize: 34, fontWeight: 750, color: theme.ink, lineHeight: 1.35 }}>
            {params.caption ?? ""}
          </div>
        </FadeSlide>
      </div>
    </div>
  </AbsoluteFill>
);
