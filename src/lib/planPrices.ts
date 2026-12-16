/**
 * Maintenance plan prices: whatever the ProWorx Ops app has. Built in from src/data/plans.json (filled from the app's
 * price feed at build time), then refreshed from the feed in the browser so a change in the app shows right away.
 * Yearly option: 12 months less the yearly percent, or, while a yearly promotion runs, the promotion instead.
 */
import { useEffect, useState } from "react";
import built from "@/data/plans.json";

export type PlanKey = "full" | "exterior";
export type Annual = { on: boolean; pct: number; promo: string | null; promoEndsOn: string | null };
/** Sizes always read smallest to largest: Coupe, Sedan, SUV, Truck, Large SUV, Van (the order Charles uses everywhere). */
const ORDER = ["coupe", "sedan", "suv", "truck", "xl", "van"];
const sizeOrder = (l: { key: string; label: string }[]) => [...l].sort((a, b) => (ORDER.indexOf(a.key) + 1 || 99) - (ORDER.indexOf(b.key) + 1 || 99));

export type Plans = { memberships: Record<PlanKey, Record<string, number>>; memberSizes: { key: string; label: string }[]; annual: Annual };
export type Tier = { key: string; label: string; monthly: number; yearly: number; saved: number };

const FEED = "https://ops.proworxdetailing.com/api/public/prices";
export const BUILT_PLANS: Plans = { ...(built as Plans), memberSizes: sizeOrder((built as Plans).memberSizes) };

function valid(j: unknown): Plans | null {
  const x = j as Partial<Plans> | null;
  const m = x?.memberships;
  if (!m?.full || !m?.exterior) return null;
  for (const sizes of [m.full, m.exterior]) for (const v of Object.values(sizes)) if (!Number.isInteger(v) || v < 20 || v > 2000) return null;
  const a = (x?.annual ?? {}) as Partial<Annual>;
  return {
    memberships: { full: m.full, exterior: m.exterior },
    memberSizes: sizeOrder(x?.memberSizes?.length ? x.memberSizes : BUILT_PLANS.memberSizes),
    annual: { on: a.on !== false, pct: Number(a.pct ?? 0), promo: a.promo ?? null, promoEndsOn: a.promoEndsOn ?? null },
  };
}

let cache: Promise<Plans | null> | null = null;
/** Live plan prices (one request per page load), or the built-in ones until it answers. */
export function usePlanPrices(): Plans {
  const [plans, setPlans] = useState<Plans>(BUILT_PLANS);
  useEffect(() => {
    cache ??= fetch(FEED).then((r) => (r.ok ? r.json() : null)).then(valid).catch(() => null);
    let live = true;
    cache.then((p) => { if (live && p) setPlans(p); });
    return () => { live = false; };
  }, []);
  return plans;
}

/** 12 months less the yearly percent, rounded down to the dollar; the full 12 months while a promotion runs. */
export function yearlyPrice(monthly: number, a: Annual): number {
  const pct = a.promo ? 0 : a.pct;
  return pct > 0 ? Math.floor((monthly * 12 * (100 - pct)) / 100) : monthly * 12;
}

/** The plan's vehicle sizes in the app's order and words, each with its monthly and yearly price. */
export function planTiers(p: Plans, plan: PlanKey): Tier[] {
  const prices = p.memberships[plan] ?? {};
  return p.memberSizes.filter((s) => prices[s.key] != null).map((s) => {
    const monthly = prices[s.key];
    const yearly = yearlyPrice(monthly, p.annual);
    return { key: s.key, label: s.label, monthly, yearly, saved: monthly * 12 - yearly };
  });
}

/** The lowest monthly price of a plan ("starting at"). */
export const planFrom = (p: Plans, plan: PlanKey) => Math.min(...Object.values(p.memberships[plan] ?? { x: 0 }));

/** The yearly badge: "Save 5%" or the promotion. Null when the yearly option is off. */
export function yearlyBadge(a: Annual): string | null {
  if (!a.on) return null;
  if (a.promo) return `Includes ${a.promo}`;
  return a.pct > 0 ? `Save ${a.pct}%` : "Pay yearly";
}
