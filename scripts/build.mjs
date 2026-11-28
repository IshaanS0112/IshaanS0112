// Builds the static SVGs for the profile README: animated header + project cards,
// each in a dark (Graphite) and light (Paper) variant.
// Usage: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { THEMES, esc, wrap, SANS, MONO } from "./theme.mjs";
import { characterHeader } from "./character.mjs";

const projects = JSON.parse(readFileSync(new URL("../data/projects.json", import.meta.url), "utf8"));
mkdirSync(new URL("../assets/cards/", import.meta.url), { recursive: true });
const out = (p, s) => writeFileSync(new URL(`../assets/${p}`, import.meta.url), s);

// ---------- header: dot field with a ripple that sweeps outward ----------
function header(t, mode) {
  const W = 1200, H = 300, GAP = 24, cx = 930, cy = 150;
  const rings = 18;
  let dots = "";
  for (let y = 12; y < H; y += GAP) {
    for (let x = 612; x < W; x += GAP) {
      const ring = Math.min(rings - 1, Math.floor(Math.hypot(x - cx, y - cy) / 26));
      dots += `<circle class="d r${ring}" cx="${x}" cy="${y}" r="1.6"/>`;
    }
  }
  const ringCss = Array.from({ length: rings }, (_, i) => `.r${i}{animation-delay:${(i * 0.09).toFixed(2)}s}`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ishaan Singh. I build systems where the numbers have to hold up.">
<style>
.d{fill:${t.dot};animation:p 4.2s cubic-bezier(.2,0,0,1) infinite}
@keyframes p{0%,100%{fill:${t.dot};transform:none}8%{fill:${t.accentDot};transform:translateY(-3px)}22%{fill:${t.dot};transform:none}}
.d{transform-box:fill-box;transform-origin:center}
${ringCss}
.cap{animation:b 1.1s steps(1) infinite}@keyframes b{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.d,.cap{animation:none}}
</style>
<rect width="${W}" height="${H}" rx="12" fill="${t.bg}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="none" stroke="${t.border}"/>
<g>${dots}</g>
<rect x="48" y="62" width="3" height="14" fill="${t.accent}"/>
<text x="62" y="74" font-family="${MONO}" font-size="14" letter-spacing="1.6" fill="${t.muted}">BACKEND · AI/ML · CLOUD &amp; DEVOPS · PRODUCT</text>
<text x="46" y="140" font-family="${SANS}" font-size="56" font-weight="600" letter-spacing="-1.5" fill="${t.text}">Ishaan Singh</text>
<text x="48" y="186" font-family="${SANS}" font-size="24" fill="${t.muted}">I build systems where the numbers have to hold up.</text>
<text x="48" y="246" font-family="${MONO}" font-size="15" fill="${t.subtle}">$ <tspan fill="${t.muted}">12 projects · 2,500+ tests · every metric measured</tspan><tspan class="cap" fill="${t.accent}"> ▍</tspan></text>
</svg>`;
}

// ---------- project card ----------
function card(p, t) {
  const W = 420, H = 230;
  const lines = wrap(p.claim, 46).slice(0, 3);
  const ms = p.metrics.slice(0, 3);
  const colW = (W - 48) / 3;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.name)}: ${esc(p.claim)}">
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="${t.surface}" stroke="${t.border}"/>
<rect x="24" y="26" width="2" height="10" fill="${t.accent}"/>
<text x="34" y="35" font-family="${MONO}" font-size="11" letter-spacing="0.9" fill="${t.muted}">${esc(p.domain.toUpperCase())}</text>
<text x="${W - 24}" y="35" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.subtle}">${esc(roleLabels(p))}</text>
<text x="24" y="68" font-family="${SANS}" font-size="22" font-weight="600" letter-spacing="-0.4" fill="${t.text}">${esc(p.name)}</text>
${lines.map((l, i) => `<text x="24" y="${94 + i * 19}" font-family="${SANS}" font-size="13.5" fill="${t.muted}">${esc(l)}</text>`).join("\n")}
<line x1="24" x2="${W - 24}" y1="160" y2="160" stroke="${t.border}"/>
${ms
  .map((m, i) => {
    const x = 24 + i * colW;
    return `<text x="${x}" y="186" font-family="${MONO}" font-size="${m.value.length > 9 ? 14 : 17}" fill="${t.text}">${esc(m.value)}</text>
<text x="${x}" y="206" font-family="${SANS}" font-size="11" fill="${t.subtle}">${esc(trunc(m.short || m.label, 22))}</text>`;
  })
  .join("\n")}
</svg>`;
}

const ROLE = { backend: "Backend", ai: "AI", ml: "ML", pm: "Product", cloud: "Cloud" };
const roleLabels = (p) => {
  const r = Object.keys(p.roles || {}).map((k) => ROLE[k]);
  return r.length > 3 ? `${r.slice(0, 3).join(" · ")} +${r.length - 3}` : r.join(" · ");
};
const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

for (const [mode, t] of Object.entries(THEMES)) {
  out(`header-${mode}.svg`, characterHeader(t, mode));
  for (const p of projects.filter((p) => p.featured)) out(`cards/${p.slug}-${mode}.svg`, card(p, t));
}
console.log("built header + %d cards × 2 themes", projects.filter((p) => p.featured).length);
