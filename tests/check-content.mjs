// Checks data.js (required fields, dates, links) and the two colour themes.
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const errors = [];
const need = (ok, msg) => { if (!ok) errors.push(msg); };

// ---- data.js ----
const ctx = { window: {} };
vm.runInNewContext(read("data.js"), ctx);
const D = ctx.window.PORTFOLIO;
const KINDS = ["work", "education", "project", "award", "life", "next"];
const link = (u, where) => {
  if (!u) return; // blank links are hidden by the site
  if (/^https:\/\/\S+$/.test(u)) return;
  need(!/^\w+:/.test(u) && existsSync(new URL(`../${u}`, import.meta.url)), `${where}: bad link or missing file "${u}"`);
};
const ids = D.projects.map((p) => p.id);
need(new Set(ids).size === ids.length, "projects: duplicate id");
for (const p of D.projects) {
  for (const f of ["id", "title", "year", "blurb"]) need(p[f], `project ${p.id}: missing ${f}`);
  need(["live", "building", "archived"].includes(p.status), `project ${p.id}: unknown status "${p.status}"`);
  for (const [k, u] of Object.entries(p.links || {})) link(u, `project ${p.id} ${k}`);
}
for (const t of D.timeline) {
  for (const f of ["when", "title", "org"]) need(t[f], `timeline "${t.title}": missing ${f}`);
  need(/^\d{4}-(0[1-9]|1[0-2])$/.test(t.date), `timeline "${t.title}": date must be YYYY-MM`);
  need(KINDS.includes(t.kind), `timeline "${t.title}": unknown kind "${t.kind}"`);
  need(!t.project || ids.includes(t.project), `timeline "${t.title}": no project "${t.project}"`);
}
for (const [k, u] of Object.entries(D.person.links)) link(u, `person ${k}`);
link(D.cv.pdf, "cv.pdf");
link(D.person.photo, "person.photo");

// ---- files used by index.html ----
for (const [, f] of read("index.html").matchAll(/(?:src|href)="([\w./-]+\.(?:js|css))"/g)) {
  need(existsSync(new URL(`../${f}`, import.meta.url)), `index.html: missing ${f}`);
}

// ---- themes: same variables, readable text (WCAG AA, 4.5:1) ----
const css = read("styles.css");
const theme = (n) => Object.fromEntries([...css.match(new RegExp(`\\[data-theme="${n}"\\] \\{([^}]*)\\}`))[1].matchAll(/(--[\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
const light = theme("light"), dark = theme("dark");
need(Object.keys(light).join() === Object.keys(dark).join(), "themes define different variables");
for (const [name, t] of Object.entries({ light, dark })) {
  for (const [fg, bg] of [["--ink", "--bg"], ["--muted", "--bg"], ["--dim", "--bg"], ["--muted", "--card-2"], ["--dim", "--card-2"], ["--on-accent", "--accent"]]) {
    need(contrast(t[fg], t[bg]) >= 4.5, `${name}: ${fg} on ${bg} has contrast ${contrast(t[fg], t[bg]).toFixed(2)}, needs 4.5`);
  }
}

console.log(errors.length ? errors.join("\n") : `Content check passed: ${D.projects.length} projects, ${D.timeline.length} timeline entries, 2 themes.`);
process.exit(errors.length ? 1 : 0);
