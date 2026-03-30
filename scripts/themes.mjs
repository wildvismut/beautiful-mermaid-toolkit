import { THEMES } from "beautiful-mermaid";

export const CUSTOM_THEMES = {
  "clean-light": {
    bg: "#ffffff",
    fg: "#1f2937",
    accent: "#2563eb",
    muted: "#6b7280",
    surface: "#f8fafc",
    border: "#cbd5e1",
    line: "#64748b",
  },

  "clean-dark": {
    bg: "#0f172a",
    fg: "#e2e8f0",
    accent: "#38bdf8",
    muted: "#94a3b8",
    surface: "#1e293b",
    border: "#334155",
    line: "#64748b",
  },

  "spring-dark": {
    bg: "#0b1020",
    fg: "#e5e7eb",
    accent: "#6ee7b7",
    muted: "#9ca3af",
    surface: "#111827",
    border: "#374151",
    line: "#10b981",
  },
};

export const ALL_THEMES = {
  ...THEMES,
  ...CUSTOM_THEMES,
};

export function getTheme(themeName) {
  return ALL_THEMES[themeName] ?? ALL_THEMES["github-light"] ?? {
    bg: "#ffffff",
    fg: "#27272A",
  };
}

export function listThemes() {
  return Object.keys(ALL_THEMES).sort();
}