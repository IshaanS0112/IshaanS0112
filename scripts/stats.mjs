// Live stats card. Runs daily in Actions (GITHUB_TOKEN) or locally:
//   GITHUB_TOKEN=$(gh auth token) node scripts/stats.mjs
import { writeFileSync } from "node:fs";
import { THEMES, esc, SANS, MONO } from "./theme.mjs";

const USER = process.env.PROFILE_USER || "IshaanS0112";
const TOKEN = process.env.GITHUB_TOKEN;
if (!TOKEN) throw new Error("GITHUB_TOKEN is required");

const query = `query($login:String!){ user(login:$login){
  contributionsCollection{ contributionCalendar{ totalContributions } totalCommitContributions totalPullRequestContributions }
  repositories(first:100, ownerAffiliations:OWNER, isFork:false, privacy:PUBLIC){
    totalCount
    nodes{ stargazerCount languages(first:10, orderBy:{field:SIZE,direction:DESC}){ edges{ size node{ name } } } }
  }
}}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json", "User-Agent": "profile-stats" },
  body: JSON.stringify({ query, variables: { login: USER } }),
});
const json = await res.json();
if (json.errors) throw new Error(JSON.stringify(json.errors));
const u = json.data.user;

const repos = u.repositories.nodes.filter((r) => r.languages.edges.length); // skip the profile repo etc.
const langs = {};
for (const r of repos) for (const e of r.languages.edges) langs[e.node.name] = (langs[e.node.name] || 0) + e.size;
// Notebooks inflate byte counts with output cells; leave them out of the code mix.
delete langs["Jupyter Notebook"];
const total = Object.values(langs).reduce((a, b) => a + b, 0);
const top = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 6);

const stats = [
  { v: String(u.repositories.totalCount), l: "public repositories" },
  { v: String(Object.values(langs).filter((b) => b / total >= 0.01).length), l: "languages above 1% of code" },
  { v: `${(total / 1e6).toFixed(1)} MB`, l: "of source across repos" },
  { v: String(u.contributionsCollection.totalPullRequestContributions), l: "pull requests, last 12 months" },
];

function svg(t) {
  const W = 860, H = 210;
  const colW = (W - 48) / 4;
  let x = 24, bar = "", legend = "";
  const greys = [t.muted, t.subtle, t.bar, t.border, t.border];
  top.forEach(([name, size], i) => {
    const w = Math.max(2, ((W - 48) * size) / total);
    const fill = i === 0 ? t.accent : greys[Math.min(i - 1, greys.length - 1)];
    bar += `<rect x="${x.toFixed(1)}" y="138" width="${(w - 2).toFixed(1)}" height="8" rx="2" fill="${fill}"/>`;
    x += w;
  });
  let lx = 24;
  top.forEach(([name, size], i) => {
    const label = `${name} ${((100 * size) / total).toFixed(0)}%`;
    const fill = i === 0 ? t.accent : greys[Math.min(i - 1, greys.length - 1)];
    legend += `<rect x="${lx}" y="166" width="8" height="8" rx="2" fill="${fill}"/><text x="${lx + 14}" y="174" font-family="${MONO}" font-size="12" fill="${i === 0 ? t.text : t.muted}">${esc(label)}</text>`;
    lx += 26 + label.length * 7.4;
  });
  const updated = new Date().toISOString().slice(0, 10);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub stats for ${USER}">
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="${t.surface}" stroke="${t.border}"/>
<rect x="24" y="26" width="2" height="10" fill="${t.accent}"/>
<text x="34" y="35" font-family="${MONO}" font-size="11" letter-spacing="0.9" fill="${t.muted}">CODE MIX · LIVE</text>
<text x="${W - 24}" y="35" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.subtle}">updated ${updated}</text>
${stats.map((s, i) => `<text x="${24 + i * colW}" y="84" font-family="${MONO}" font-size="28" fill="${t.text}">${esc(s.v)}</text><text x="${24 + i * colW}" y="106" font-family="${SANS}" font-size="12" fill="${t.subtle}">${esc(s.l)}</text>`).join("")}
${bar}
${legend}
</svg>`;
}

for (const [mode, t] of Object.entries(THEMES)) writeFileSync(new URL(`../assets/stats-${mode}.svg`, import.meta.url), svg(t));
console.log("stats:", stats.map((s) => `${s.v} ${s.l}`).join(" | "), "| langs:", top.map((x) => x[0]).join(", "));
