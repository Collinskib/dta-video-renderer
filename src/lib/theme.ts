export const theme = {
  bg: "#0a0e14",
  bg2: "#0f1620",
  panel: "#141c28",
  panelEdge: "#223047",
  ink: "#e8eef6",
  dim: "#93a4b8",
  faint: "#5b6b80",
  accent: "#f0a63c", // amber — Kenya warmth
  accent2: "#46c8e0", // cyan — tech
  good: "#4ade80",
  warn: "#f87171",
  font: "'Inter Variable', 'Inter', system-ui, sans-serif",
} as const;

export const springs = {
  snappy: { damping: 22, stiffness: 220, mass: 0.7 },
  gentle: { damping: 26, stiffness: 90, mass: 1 },
  heavy: { damping: 30, stiffness: 60, mass: 1.4 },
} as const;
