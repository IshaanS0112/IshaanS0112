// Skills board: brand-coloured icon tiles grouped by role. Tiles pop in once, then ride a slow wave.
// Usage: node scripts/skills.mjs
import { writeFileSync } from "node:fs";
import * as si from "simple-icons";
import { THEMES, esc, SANS, MONO } from "./theme.mjs";

const I = (slug, name) => {
  const k = "si" + slug[0].toUpperCase() + slug.slice(1);
  const icon = si[k];
  if (!icon) throw new Error(`missing icon ${slug}`);
  return { name: name ?? icon.title, path: icon.path, hex: icon.hex };
};

const GROUPS = [
  { label: "Languages", color: "#E8EAED", light: "#15171A", items: [I("python"), I("go"), I("cplusplus", "C++"), I("typescript"), I("openjdk", "Java"), I("r")] },
  { label: "Backend", color: "#C6F432", light: "#4D7C0F", items: [I("fastapi"), I("postgresql"), I("mongodb"), I("supabase"), I("nodedotjs", "Node.js"), I("nextdotjs", "Next.js"), I("react")] },
  { label: "AI / ML", color: "#B794F6", light: "#7C3AED", items: [I("pytorch"), I("scikitlearn", "sklearn"), I("opencv"), I("ultralytics", "YOLO"), I("numpy"), I("pandas"), I("onnx"), I("langchain"), I("claude"), I("jupyter")] },
  { label: "Cloud & DevOps", color: "#60A5FA", light: "#1D4ED8", items: [{ name: "AWS", hex: "FF9900" }, I("docker"), I("kubernetes"), I("terraform"), I("githubactions", "Actions"), I("prometheus"), I("grafana"), I("trivy"), I("linux"), I("git")] },
  { label: "Data & IoT", color: "#FBBF24", light: "#B45309", items: [I("googlebigquery", "BigQuery"), I("flutter"), I("espressif", "ESP32"), I("arduino"), I("vercel")] },
];

function shade(hex, mode) {
  const n = parseInt(hex, 16);
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  if (mode === "dark" && lum < 0.28) return "#E8EAED";
  if (mode === "light" && lum > 0.8) return "#15171A";
  return `#${hex}`;
}

function board(t, mode) {
  const W = 1200, TILE = 66, GAPX = 12, LEFT = 220, ROW = 98, TOP = 32;
  const H = TOP + GROUPS.length * ROW + 10;
  let k = 0;
  const rows = GROUPS.map((g, gi) => {
    const y = TOP + gi * ROW;
    const gc = mode === "light" ? g.light : g.color;
    const tiles = g.items.map((it, i) => {
      const x = LEFT + i * (TILE + GAPX);
      const c = shade(it.hex, mode);
      const delay = (k++ * 0.045).toFixed(3);
      const wave = ((gi * 0.5 + i * 0.18) % 3.2).toFixed(2);
      const icon = it.path
        ? `<svg x="${(TILE - 28) / 2}" y="9" width="28" height="28" viewBox="0 0 24 24"><path d="${it.path}" fill="${c}"/></svg>`
        : `<text x="${TILE / 2}" y="31" text-anchor="middle" font-family="${MONO}" font-size="15" font-weight="800" fill="${c}">${esc(it.name)}</text>`;
      return `<g transform="translate(${x} ${y})"><g><g class="wave" style="animation-delay:${wave}s">
<rect width="${TILE}" height="${TILE}" rx="12" fill="${t.surface}" stroke="${t.border}"/>
${icon}
<text x="${TILE / 2}" y="56" text-anchor="middle" font-family="${SANS}" font-size="10" fill="${t.muted}">${esc(it.name.length > 11 ? it.name.slice(0, 10) + "…" : it.name)}</text>
</g></g></g>`;
    }).join("\n");
    return `<g>
<circle cx="32" cy="${y + TILE / 2}" r="4" fill="${t.muted}"/>
<text x="46" y="${y + TILE / 2 + 5}" font-family="${MONO}" font-size="13" letter-spacing="0.6" fill="${t.text}">${esc(g.label.toUpperCase())}</text>
${tiles}
</g>`;
  }).join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Skills: ${esc(GROUPS.flatMap((g) => g.items.map((i) => i.name)).join(", "))}">
<style>
.wave{animation:wave 3.2s ease-in-out infinite}
@keyframes wave{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.wave{animation:none}}
</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.border}"/>
${rows}
</svg>`;
}

for (const [mode, t] of Object.entries(THEMES)) writeFileSync(new URL(`../assets/skills-${mode}.svg`, import.meta.url), board(t, mode));
console.log("built skills board ×2 (%d tools)", GROUPS.reduce((n, g) => n + g.items.length, 0));
