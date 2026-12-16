// Fills the price tokens (like @@io.sedan@@) in the built site with the live prices from the ProWorx Ops app.
// Source of truth: https://ops.proworxdetailing.com/api/public/prices (change the hourly rates in Ops and rebuild the site).
// If the feed can't be reached or looks wrong, the committed fallback prices are used so a build never ships blank or broken prices.
import { readFileSync, writeFileSync, readdirSync, statSync, renameSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const FEED = process.env.PRICES_URL || "https://ops.proworxdetailing.com/api/public/prices";
const SLUG = { "standard-inside-and-out": "io", "interior-only-detail": "int", "exterior-only-detail": "ext" };
const SIZES = ["coupe", "sedan", "suv", "truck", "xl", "van"];
const dist = process.argv[2] || "dist";

const fallback = JSON.parse(readFileSync(new URL("../src/data/prices.fallback.json", import.meta.url), "utf8"));

async function live() {
  try {
    const r = await fetch(FEED, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const out = {};
    for (const p of j.packages ?? []) if (SLUG[p.slug]) out[SLUG[p.slug]] = p.sizes;
    for (const g of Object.values(SLUG)) for (const s of SIZES) {
      const v = out[g]?.[s];
      if (!Number.isInteger(v) || v < 30 || v > 1500) throw new Error(`bad price for ${g}.${s}: ${v}`);
    }
    return out;
  } catch (e) {
    console.warn(`[apply-prices] using fallback prices (${e.message})`);
    return null;
  }
}

const prices = (await live()) ?? fallback;
// Maintenance plan prices (written by scripts/fetch-plans.mjs before the build): @@mp.full.min@@ is the lowest monthly
// Inside & Out plan price, @@mp.exterior.sedan@@ a single size.
const plans = JSON.parse(readFileSync(new URL("../src/data/plans.json", import.meta.url), "utf8")).memberships;
const planPrice = (plan, z) => (z === "min" ? Math.min(...Object.values(plans[plan])) : plans[plan][z]);
console.log(`[apply-prices] source: ${prices === fallback ? "fallback file" : "live feed"}`);

let files = 0, swaps = 0;
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|js|css|txt|xml|json|mjs)$/.test(n)) {
      const s = readFileSync(p, "utf8");
      if (!s.includes("@@")) continue;
      const t = s
        .replace(/@@(io|int|ext)\.(coupe|sedan|suv|truck|xl|van)@@/g, (_, g, z) => { swaps++; return String(prices[g][z]); })
        .replace(/@@mp\.(full|exterior)\.(min|coupe|sedan|suv|truck|xl|van)@@/g, (_, g, z) => { swaps++; return String(planPrice(g, z)); });
      if (t !== s) { writeFileSync(p, t); files++; }
    }
  }
};
walk(dist);
// Filling prices changes a file's content but not the name Vite gave it, and those names are cached for a year (immutable).
// Visitors would keep the old prices, so every changed asset gets a new name made from its final content, and every file that
// points at it is updated (repeating until nothing moves, because a changed file changes the files that import it).
{
  const names = (d, out = []) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) names(p, out); else out.push(p); } return out; };
  const RE = /^(.*)-([A-Za-z0-9_-]{8})\.(js|css)$/;
  let renamed = 0;
  for (let round = 0; round < 12; round++) {
    const map = new Map();
    for (const p of names(join(dist, "assets"))) {
      const base = p.split("/").pop();
      const m = RE.exec(base);
      if (!m) continue;
      const h = createHash("sha256").update(readFileSync(p)).digest("base64url").slice(0, 8);
      if (h !== m[2]) { const next = `${m[1]}-${h}.${m[3]}`; renameSync(p, p.slice(0, p.length - base.length) + next); map.set(base, next); }
    }
    if (!map.size) break;
    renamed += map.size;
    for (const f of names(dist)) {
      if (!/\.(html|js|css|mjs|json|txt|xml)$/.test(f)) continue;
      let t = readFileSync(f, "utf8"), changed = false;
      for (const [old, next] of map) if (t.includes(old)) { t = t.split(old).join(next); changed = true; }
      if (changed) writeFileSync(f, t);
    }
  }
  console.log(`[apply-prices] ${renamed} asset file names refreshed so browsers fetch the new prices`);
}
// Anything left over means a typo'd token: stop the build rather than publish "@@" on the site.
const left = [];
const scan = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) scan(p); else if (/\.(html|js|txt|xml|json)$/.test(n) && /@@(io|int|ext|mp)\./.test(readFileSync(p, "utf8"))) left.push(p); } };
scan(dist);
if (left.length) { console.error("[apply-prices] unfilled price tokens in:", left.join(", ")); process.exit(1); }
console.log(`[apply-prices] ${swaps} prices filled in ${files} files`);
