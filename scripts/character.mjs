// Profile header, Apple-style: big name, role words lighting up in turn, a "now playing" pill,
// and the illustrated avatar (scripts/avatar.mjs) bobbing to the music. SVG + CSS only.
import { SANS, MONO } from "./theme.mjs";
import { avatarStyle, avatarBody } from "./avatar.mjs";

const WORDS = ["Backend.", "AI.", "ML.", "Cloud.", "Product."];
const ARTISTS = ["Playboi Carti", "Drake"];

export function characterHeader(t, mode) {
  const W = 1200, H = 420;
  const cyc = WORDS.length * 1.4;
  const words = `<text x="52" y="246" font-family="${SANS}" font-size="30" font-weight="600" fill="${t.text}">${WORDS.map(
    (w, i) => `<tspan class="w" style="animation-delay:${(i * 1.4).toFixed(1)}s">${w}</tspan>`,
  ).join(" ")}</text>`;
  const artists = ARTISTS.map(
    (a, i) => `<text class="ar ar${i}" style="animation-delay:${i * 3}s" x="122" y="330" font-family="${SANS}" font-size="17" font-weight="600" fill="${t.text}">${a}</text>`,
  ).join("");
  const bars = [0, 1, 2, 3].map((b) => `<rect x="${290 + b * 7}" y="304" width="4" height="22" rx="2" fill="${t.accent}" style="animation-delay:${b * 0.15}s"/>`).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ishaan Singh. Backend, AI, ML, Cloud, Product. Now playing: Playboi Carti, Drake.">
<style>
${avatarStyle}
.w{fill-opacity:.28;animation:w ${cyc}s ease-in-out infinite}
@keyframes w{0%,4%{fill-opacity:.28}8%,18%{fill-opacity:1}24%,100%{fill-opacity:.28}}
.ar{opacity:0;animation:ar 6s ease-in-out infinite}.ar0{opacity:1}
@keyframes ar{0%{opacity:0}6%,44%{opacity:1}50%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.w{animation:none;fill-opacity:1}.ar{animation:none}}
</style>
<rect width="${W}" height="${H}" rx="22" fill="${t.bg}"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${t.border}"/>
<radialGradient id="glow-${mode}" cx="0.5" cy="0.6" r="0.5"><stop offset="0" stop-color="${t.accent}" stop-opacity="${mode === "dark" ? 0.22 : 0.12}"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
<ellipse cx="930" cy="250" rx="300" ry="200" fill="url(#glow-${mode})"/>

<text x="54" y="104" font-family="${SANS}" font-size="20" font-weight="600" fill="${t.muted}">Hi, I'm</text>
<text x="48" y="190" font-family="${SANS}" font-size="86" font-weight="700" letter-spacing="-3.5" fill="${t.text}">Ishaan Singh.</text>
${words}

<g>
  <rect x="52" y="290" width="270" height="56" rx="28" fill="${t.surface}" stroke="${t.border}"/>
  <circle cx="86" cy="318" r="18" fill="${t.text}"/>
  <rect x="80" y="310" width="4" height="16" rx="1.5" fill="${t.bg}"/><rect x="88" y="310" width="4" height="16" rx="1.5" fill="${t.bg}"/>
  <text x="122" y="311" font-family="${SANS}" font-size="10.5" font-weight="600" letter-spacing="1.2" fill="${t.subtle}">NOW PLAYING</text>
  ${artists}
  <g class="ch-eq">${bars}</g>
</g>
<text x="54" y="386" font-family="${MONO}" font-size="13" fill="${t.subtle}">B.E. Computer Engineering, Thapar '27 · open to internships &amp; grad roles</text>

<g transform="translate(762 18) scale(0.84)" style="color:${t.muted}">
${avatarBody({ noteColor: t.muted, id: `hdr-${mode}` })}
</g>
</svg>`;
}
