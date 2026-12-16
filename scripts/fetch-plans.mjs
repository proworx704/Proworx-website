// Runs before the build: writes the ProWorx Ops app's current maintenance plan prices (and the yearly option) into
// src/data/plans.json, so every page that shows plan prices is built with whatever the app has.
// Source of truth: https://ops.proworxdetailing.com/api/public/prices. If the feed can't be reached or looks wrong,
// the committed file is kept, so a build never ships blank or broken prices. Pages also refresh from the feed in the
// browser (src/lib/planPrices.ts), so a price change in the app shows even before the next rebuild.
import { readFileSync, writeFileSync } from "node:fs";

const FEED = process.env.PRICES_URL || "https://ops.proworxdetailing.com/api/public/prices";
const FILE = new URL("../src/data/plans.json", import.meta.url);

export const ORDER = ["coupe", "sedan", "suv", "truck", "xl", "van"];

function validPlans(j) {
  const m = j?.memberships;
  if (!m || typeof m !== "object") return null;
  for (const plan of ["full", "exterior"]) {
    const sizes = m[plan];
    if (!sizes || !Object.keys(sizes).length) return null;
    for (const v of Object.values(sizes)) if (!Number.isInteger(v) || v < 20 || v > 2000) return null;
  }
  const a = j.annual ?? {};
  const pct = Number(a.pct ?? 0);
  return {
    memberships: { full: m.full, exterior: m.exterior },
    // Smallest to largest: Coupe, Sedan, SUV, Truck, Large SUV, Van.
    memberSizes: (Array.isArray(j.memberSizes) && j.memberSizes.length ? j.memberSizes.map((s) => ({ key: String(s.key), label: String(s.label) })) : JSON.parse(readFileSync(FILE, "utf8")).memberSizes)
      .sort((a, b) => (ORDER.indexOf(a.key) + 1 || 99) - (ORDER.indexOf(b.key) + 1 || 99)),
    annual: { on: a.on !== false, pct: pct >= 0 && pct <= 50 ? pct : 0, promo: typeof a.promo === "string" && a.promo.trim() ? a.promo.trim() : null, promoEndsOn: typeof a.promoEndsOn === "string" ? a.promoEndsOn : null },
  };
}

try {
  const r = await fetch(FEED, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const plans = validPlans(await r.json());
  if (!plans) throw new Error("feed has no plan prices yet");
  writeFileSync(FILE, JSON.stringify(plans, null, 2) + "\n");
  console.log("[fetch-plans] plan prices from the live feed");
} catch (e) {
  console.warn(`[fetch-plans] keeping committed plan prices (${e.message})`);
}
