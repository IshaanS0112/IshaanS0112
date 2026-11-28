// Apple-style dark and light token values, same as the portfolio site.
export const THEMES = {
  dark: {
    bg: "#000000", surface: "#161617", border: "#2C2C2E", text: "#F5F5F7", muted: "#A1A1A6",
    subtle: "#6E6E73", accent: "#2997FF", dot: "#1D1D1F", accentDot: "#2997FF", bar: "#424245",
  },
  light: {
    bg: "#F5F5F7", surface: "#FFFFFF", border: "#D2D2D7", text: "#1D1D1F", muted: "#6E6E73",
    subtle: "#86868B", accent: "#0071E3", dot: "#E8E8ED", accentDot: "#0071E3", bar: "#D2D2D7",
  },
};

export const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
export const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function wrap(text, max) {
  const words = text.split(/\s+/), lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max) { lines.push(line.trim()); line = w; }
    else line += " " + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}
