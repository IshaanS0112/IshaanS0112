// Illustrated Ishaan, drawn from his photo: wavy dark hair with a side fringe, rectangular glasses,
// short beard, white football-style jersey with maroon trim, arms crossed, black watch.
// Adds over-ear headphones and music notes. Pure SVG + CSS (class prefix "ch-") so it animates
// inside a GitHub README <img> and can be inlined on the site.
// Usage: avatar({ id }) -> { style, body } for a 400 x 480 box; or `node scripts/avatar.mjs` writes assets/avatar.svg.
import { writeFileSync } from "node:fs";

const C = {
  skin: "#B87A4F", skinShade: "#9C6341", skinLight: "#C98D60",
  hair: "#2A1C14", hairHi: "#3D2A1E",
  shirt: "#141416", shirtShade: "#2A2A2E", trim: "#2A2A2E", print: "#E0242F", printDim: "#8E1B22",
  frame: "#2B2B2E", lens: "rgba(255,255,255,0.10)",
  phone: "#E8E8ED", phoneShade: "#C7C7CC", cushion: "#3A3A3C",
  watch: "#1C1C1E", mouth: "#5C2F1E",
};

export const avatarStyle = `
.ch-bob{transform-box:view-box;transform-origin:200px 300px;animation:ch-bob .72s ease-in-out infinite}
@keyframes ch-bob{0%,100%{transform:rotate(-1.4deg) translateY(0)}50%{transform:rotate(1.4deg) translateY(2px)}}
.ch-blink{transform-box:fill-box;transform-origin:center;animation:ch-blink 4.6s infinite}
@keyframes ch-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.12)}}
.ch-note{opacity:0;animation:ch-note 2.9s ease-out infinite}
@keyframes ch-note{0%{opacity:0;transform:translate(0,0) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate(26px,-90px) rotate(14deg)}}
.ch-note.l{animation-name:ch-note-l}
@keyframes ch-note-l{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}100%{opacity:0;transform:translate(-30px,-84px) rotate(-12deg)}}
.ch-eq rect{transform-box:fill-box;transform-origin:bottom;animation:ch-eq .9s ease-in-out infinite}
@keyframes ch-eq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
[data-music="off"] .ch-bob,[data-music="off"] .ch-eq rect{animation-play-state:paused}
[data-music="off"] .ch-note{display:none}
@media (prefers-reduced-motion:reduce){.ch-bob,.ch-blink,.ch-note,.ch-eq rect{animation:none}.ch-note{opacity:0}}
`;

const note = (x, y, d, cls = "") =>
  `<g class="ch-note ${cls}" style="animation-delay:${d}s"><g transform="translate(${x} ${y})">` +
  `<ellipse cx="0" cy="0" rx="7" ry="5.2" transform="rotate(-20)" fill="currentColor"/>` +
  `<rect x="5" y="-26" width="2.6" height="26" fill="currentColor"/>` +
  `<path d="M7.6 -26 q10 4 9 14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></g></g>`;

export function avatarBody({ noteColor = "#F5F5F7", id = "ch" } = {}) {
  return `
<g style="color:${noteColor}">
  ${note(282, 150, 0)}${note(296, 176, 1.1)}${note(118, 160, 0.55, "l")}${note(104, 186, 1.7, "l")}
</g>
<!-- torso: oversized black tee, original rap-tour style print -->
<path d="M58 480 L66 372 Q76 306 148 292 L252 292 Q324 306 334 372 L342 480 Z" fill="${C.shirt}" stroke="#3A3A3C" stroke-width="2"/>
<path d="M150 292 Q200 318 250 292" fill="${C.skinShade}"/>
<path d="M146 292 Q200 324 254 292" fill="none" stroke="${C.shirtShade}" stroke-width="8" stroke-linecap="round"/>
<g transform="translate(200 346) scale(.9)" fill="${C.print}">
  <path d="M0 -34 L6 -12 L28 -12 L10 2 L17 24 L0 10 L-17 24 L-10 2 L-28 -12 L-6 -12 Z" opacity=".95"/>
  <path d="M-58 -26 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 l10 -2 Z" opacity=".8"/>
  <path d="M54 -30 l3 8 l8 1 l-6 5 l2 8 l-7 -5 l-7 5 l2 -8 l-6 -5 l8 -1 Z" opacity=".8"/>
  <circle cx="-40" cy="14" r="3"/><circle cx="44" cy="10" r="2.4"/><circle cx="-24" cy="-38" r="2"/><circle cx="30" cy="-44" r="2.6"/>
  <text x="0" y="44" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="15" font-weight="800" letter-spacing="3" fill="${C.print}">NIGHT SHIFT</text>
  <text x="0" y="60" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="8.5" font-weight="700" letter-spacing="2.4" fill="${C.printDim}">DEBUG TOUR · &#8217;27</text>
</g>
<!-- upper arms (sleeves) -->
<path d="M92 336 Q74 380 92 424" fill="none" stroke="#3A3A3C" stroke-width="60" stroke-linecap="round"/>
<path d="M308 336 Q326 380 308 424" fill="none" stroke="#3A3A3C" stroke-width="60" stroke-linecap="round"/>
<path d="M92 336 Q74 380 92 424" fill="none" stroke="${C.shirt}" stroke-width="56" stroke-linecap="round"/>
<path d="M308 336 Q326 380 308 424" fill="none" stroke="${C.shirt}" stroke-width="56" stroke-linecap="round"/>
<path d="M66 404 Q92 418 118 404" fill="none" stroke="${C.shirtShade}" stroke-width="3"/>
<path d="M282 404 Q308 418 334 404" fill="none" stroke="${C.shirtShade}" stroke-width="3"/>
<!-- crossed forearms -->
<path d="M96 428 Q170 474 296 432" fill="none" stroke="${C.skinShade}" stroke-width="44" stroke-linecap="round"/>
<path d="M304 424 Q230 470 104 440" fill="none" stroke="${C.skin}" stroke-width="44" stroke-linecap="round"/>
<path d="M118 446 Q190 470 286 430" fill="none" stroke="${C.skinLight}" stroke-width="5" opacity=".35" stroke-linecap="round"/>
<rect x="252" y="422" width="22" height="34" rx="6" fill="${C.watch}" transform="rotate(-18 263 439)"/>
<rect x="256" y="428" width="14" height="20" rx="3" fill="#2C2C2E" transform="rotate(-18 263 439)"/>

<g class="ch-bob">
  <!-- neck -->
  <path d="M176 236 L176 296 Q200 312 224 296 L224 236 Z" fill="${C.skinShade}"/>
  <!-- head -->
  <ellipse cx="200" cy="190" rx="62" ry="72" fill="${C.skin}"/>
  <!-- beard and stubble, kept inside the jaw -->
  <clipPath id="${id}-face"><ellipse cx="200" cy="190" rx="62" ry="72"/></clipPath>
  <g clip-path="url(#${id}-face)">
    <path d="M132 204 Q148 240 176 244 Q200 238 224 244 Q252 240 268 204 L268 270 L132 270 Z" fill="${C.hair}" opacity=".26"/>
    <path d="M140 226 Q156 262 200 266 Q244 262 260 226 L268 270 L132 270 Z" fill="${C.hair}" opacity=".18"/>
  </g>
  <path d="M184 232 Q200 227 216 232" fill="none" stroke="${C.hair}" stroke-width="3.2" stroke-linecap="round" opacity=".42"/>
  <path d="M183 245 Q200 256 217 245" fill="none" stroke="${C.mouth}" stroke-width="3.2" stroke-linecap="round"/>
  <!-- nose -->
  <path d="M198 200 Q192 218 198 222 Q204 224 208 220" fill="none" stroke="${C.skinShade}" stroke-width="2.6" stroke-linecap="round"/>
  <!-- eyes, brows, glasses -->
  <ellipse class="ch-blink" cx="177" cy="196" rx="5" ry="5.6" fill="#1C1C1E"/>
  <ellipse class="ch-blink" cx="223" cy="196" rx="5" ry="5.6" fill="#1C1C1E"/>
  <path d="M160 176 Q176 168 190 176" fill="none" stroke="${C.hair}" stroke-width="5" stroke-linecap="round"/>
  <path d="M210 176 Q224 168 240 176" fill="none" stroke="${C.hair}" stroke-width="5" stroke-linecap="round"/>
  <rect x="154" y="182" width="42" height="29" rx="8" fill="${C.lens}" stroke="${C.frame}" stroke-width="3.6"/>
  <rect x="204" y="182" width="42" height="29" rx="8" fill="${C.lens}" stroke="${C.frame}" stroke-width="3.6"/>
  <path d="M196 192 Q200 188 204 192" fill="none" stroke="${C.frame}" stroke-width="3.2"/>
  <line x1="154" y1="190" x2="140" y2="186" stroke="${C.frame}" stroke-width="3.2"/>
  <line x1="246" y1="190" x2="260" y2="186" stroke="${C.frame}" stroke-width="3.2"/>
  <!-- hair: middle part, curtains to both sides -->
  <path d="M136 184 Q112 126 150 94 Q188 64 240 74 Q290 92 266 184 Q262 160 250 146 Q232 140 212 126 L200 116 L188 126 Q168 140 150 146 Q140 160 136 184 Z" fill="${C.hair}"/>
  <path d="M200 112 Q178 120 162 134 Q148 148 144 166 Q154 148 172 144 Q190 138 200 124 Z" fill="${C.hairHi}"/>
  <path d="M200 112 Q222 120 238 134 Q252 148 256 166 Q246 148 228 144 Q210 138 200 124 Z" fill="${C.hairHi}"/>
  <path d="M200 84 L200 120" stroke="${C.skinShade}" stroke-width="2.2" opacity=".55"/>
  <path d="M190 92 Q164 104 152 130 M210 92 Q236 104 248 130 M178 86 Q150 96 140 118 M222 86 Q250 96 260 118" fill="none" stroke="${C.hairHi}" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
  <!-- headphones -->
  <path d="M128 200 Q124 84 200 80 Q276 84 272 200" fill="none" stroke="${C.phoneShade}" stroke-width="14" stroke-linecap="round"/>
  <path d="M128 200 Q124 84 200 80 Q276 84 272 200" fill="none" stroke="${C.phone}" stroke-width="9" stroke-linecap="round"/>
  <rect x="112" y="168" width="32" height="62" rx="15" fill="${C.phone}" stroke="${C.phoneShade}" stroke-width="2"/>
  <rect x="256" y="168" width="32" height="62" rx="15" fill="${C.phone}" stroke="${C.phoneShade}" stroke-width="2"/>
  <rect x="136" y="174" width="10" height="50" rx="5" fill="${C.cushion}"/>
  <rect x="254" y="174" width="10" height="50" rx="5" fill="${C.cushion}"/>
</g>`;
}

export function standaloneAvatar() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480" role="img" aria-label="Illustration of Ishaan with headphones on">
<style>${avatarStyle}</style>
${avatarBody({ noteColor: "#A1A1A6" })}
</svg>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(new URL("../assets/avatar.svg", import.meta.url), standaloneAvatar());
  console.log("wrote assets/avatar.svg");
}
