import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { theme, springs } from "../lib/theme";
import { Backdrop, ChapterTag, FadeSlide, Chip } from "../lib/atoms";

/** Scene 7 — schematic latency map: Nairobi vs Europe, CDN edge ring.
 * Deliberately a schematic diagram (not a literal map) — clearly illustrative. */
export const MapLatency: React.FC<{ params: any }> = ({ params }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const local = params.local ?? { label: "Nairobi", ms: "10–30 ms" };
  const remote = params.remote ?? { label: "Europe/US", ms: "150–250 ms" };
  const interactive: string[] = params.interactive ?? [];

  const arcIn = spring({ frame: frame - 14, fps, config: springs.gentle });
  const cdnAt = Math.round(durationInFrames * 0.30);
  const cdnIn = spring({ frame: frame - cdnAt, fps, config: springs.gentle });

  // ping pulses travelling the arcs
  const t1 = (frame % 40) / 40;
  const ping = (p: number) => p;

  const Nairobi = { x: 640, y: 640 };
  const Edge = { x: 640, y: 640 };
  const Europe = { x: 1280, y: 330 };

  const arcPath = `M ${Nairobi.x} ${Nairobi.y} Q ${(Nairobi.x + Europe.x) / 2 + 160} ${(Nairobi.y + Europe.y) / 2 - 40} ${Europe.x} ${Europe.y}`;
  const arcLen = 900;

  return (
    <AbsoluteFill>
      <Backdrop />
      <ChapterTag index={7} title="Does location matter?" />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* graticule-ish faint rings */}
        {[300, 460, 620, 780].map((r) => (
          <circle key={r} cx={Nairobi.x} cy={Nairobi.y} r={r} fill="none"
            stroke="#22304755" strokeWidth="1" strokeDasharray="3 9" />
        ))}

        {/* CDN edge ring around Nairobi (appears mid-scene) */}
        <circle
          cx={Edge.x} cy={Edge.y} r={190}
          fill="none" stroke={theme.accent2} strokeWidth="2.5"
          strokeDasharray="10 8" opacity={cdnIn * 0.9}
        />
        <text x={Edge.x} y={Edge.y - 208} textAnchor="middle"
          fill={theme.accent2} fontSize="22" fontFamily={theme.font}
          fontWeight="700" opacity={cdnIn} letterSpacing="3">
          CDN EDGE · NAIROBI
        </text>

        {/* long arc to Europe */}
        <path d={arcPath} fill="none" stroke={theme.warn} strokeWidth="3"
          strokeDasharray={arcLen}
          strokeDashoffset={interpolate(arcIn, [0, 1], [arcLen, 0])}
          opacity={0.9} />
        {/* travelling pulse */}
        {arcIn > 0.9 ? (
          <circle r="9" fill={theme.warn}
            style={{ filter: `drop-shadow(0 0 12px ${theme.warn})` }}>
            <animateMotion dur="2.2s" repeatCount="indefinite" path={arcPath} />
          </circle>
        ) : null}

        {/* local hop */}
        <line x1={Nairobi.x - 200} y1={Nairobi.y} x2={Nairobi.x - 60} y2={Nairobi.y}
          stroke={theme.good} strokeWidth="4" strokeLinecap="round"
          strokeDasharray="140" strokeDashoffset={interpolate(arcIn, [0, 1], [140, 0])} />
        <text x={Nairobi.x - 130} y={Nairobi.y - 26} textAnchor="middle"
          fill={theme.good} fontSize="30" fontWeight="800"
          fontFamily={theme.font}>
          {local.ms}
        </text>

        {/* nodes */}
        <g>
          <circle cx={Nairobi.x} cy={Nairobi.y} r="16" fill={theme.accent} />
          <circle cx={Nairobi.x} cy={Nairobi.y} r={16 + 8 * Math.sin(frame / 10)}
            fill="none" stroke={theme.accent} strokeWidth="2" opacity="0.5" />
          <text x={Nairobi.x} y={Nairobi.y + 52} textAnchor="middle"
            fill={theme.ink} fontSize="28" fontWeight="800"
            fontFamily={theme.font}>NAIROBI</text>
        </g>
        <g>
          <circle cx={Nairobi.x - 200} cy={Nairobi.y} r="12" fill={theme.dim} />
          <text x={Nairobi.x - 200} y={Nairobi.y + 44} textAnchor="middle"
            fill={theme.dim} fontSize="20" fontFamily={theme.font}>your user</text>
        </g>
        <g>
          <circle cx={Europe.x} cy={Europe.y} r="16" fill={theme.accent2} />
          <text x={Europe.x} y={Europe.y - 34} textAnchor="middle"
            fill={theme.ink} fontSize="26" fontWeight="800"
            fontFamily={theme.font}>EUROPE / US DC</text>
          <text x={Europe.x} y={Europe.y + 52} textAnchor="middle"
            fill={theme.warn} fontSize="30" fontWeight="800"
            fontFamily={theme.font}>{remote.ms}</text>
        </g>
      </svg>

      {/* copy blocks */}
      <div style={{ position: "absolute", left: 110, top: 150, width: 430 }}>
        <FadeSlide delay={8}>
          <div style={{ fontFamily: theme.font, fontSize: 34, fontWeight: 800, color: theme.ink, lineHeight: 1.2 }}>
            Websites? Location barely matters <span style={{ color: theme.accent2 }}>behind a CDN.</span>
          </div>
        </FadeSlide>
        <FadeSlide delay={cdnAt + 10}>
          <div style={{ marginTop: 22, fontFamily: theme.font, fontSize: 24, color: theme.dim, lineHeight: 1.5 }}>
            {params.cdnNote ?? "Visitors hit the Nairobi edge cache — not the distant origin."}
          </div>
        </FadeSlide>
      </div>
      <div style={{ position: "absolute", right: 110, bottom: 150, width: 460 }}>
        <FadeSlide delay={Math.round(durationInFrames * 0.5)}>
          <div style={{ fontFamily: theme.font, fontSize: 34, fontWeight: 800, color: theme.ink, lineHeight: 1.2 }}>
            Interactive systems? <span style={{ color: theme.warn }}>Latency is the product.</span>
          </div>
          <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 10 }}>
            {interactive.map((x) => (
              <Chip key={x} color={theme.accent}>{x}</Chip>
            ))}
          </div>
          <div style={{ marginTop: 18, fontFamily: theme.font, fontSize: 22, color: theme.dim }}>
            {params.residency}
          </div>
        </FadeSlide>
      </div>
      <div style={{
        position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center",
        fontFamily: theme.font, fontSize: 17, color: theme.faint, letterSpacing: 1.4,
      }}>
        SCHEMATIC — ILLUSTRATIVE LATENCY RANGES, NOT MEASUREMENTS
      </div>
    </AbsoluteFill>
  );
};
