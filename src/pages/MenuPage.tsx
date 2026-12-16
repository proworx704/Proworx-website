import { ArrowRight, CheckCircle2, Phone, Shield, Sparkles, ChevronDown } from "lucide-react";
import { useState } from "react";
import { PageSEO } from "@/components/PageSEO";
import { useSiteConfig } from "@/hooks/useCms";
import { trackSubscribeClick, trackCeramicDepositClick } from "@/lib/tracking";
import {
  SUBSCRIPTION_PLANS,
  PLAN_TYPE_ORDER,
  getCheckoutUrl,
  type SubscriptionPlanType,
} from "@/lib/subscriptionUrls";
import { PriceLabel, StartingPriceNote } from "@/components/PricingDisclaimer";
import { planTiers, usePlanPrices, yearlyBadge } from "@/lib/planPrices";

/* ── helpers ─────────────────────────────────────────────────────────── */
function BookBtn({ href, children, variant = "gold", onClick }: { href: string; children: React.ReactNode; variant?: "gold" | "outline"; onClick?: () => void }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all w-full sm:w-auto ${
        variant === "gold"
          ? "bg-gold-dark text-gold-foreground hover:bg-gold-dark/90"
          : "border border-gold/30 text-gold hover:bg-gold/10"
      }`}
    >
      {children}
    </a>
  );
}

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-10 md:py-14">
      {children}
    </section>
  );
}

function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold text-gold uppercase tracking-[0.2em] mb-2">{label}</p>
      <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-2">{title}</h2>
      {subtitle && <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{subtitle}</p>}
    </div>
  );
}

function TierCard({
  name,
  badge,
  description,
  features,
  prices,
  highlight,
  bookHref,
  bookLabel = "Book Now",
}: {
  name: string;
  badge?: string;
  description: string;
  features: string[];
  prices: { label: string; duration: string; price: string }[];
  highlight?: boolean;
  bookHref: string;
  bookLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl bg-card border p-5 relative ${highlight ? "border-gold shadow-lg shadow-gold/10" : "border-border"}`}>
      {badge && (
        <div className="absolute -top-2.5 left-4 px-3 py-0.5 bg-gold text-gold-foreground text-[10px] font-bold rounded-full uppercase tracking-wider">
          {badge}
        </div>
      )}
      <h3 className="font-bold text-base mt-1 mb-1">{name}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>

      {/* Collapsible features */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-xs font-semibold text-gold mb-2 hover:text-gold/80 transition-colors"
      >
        {open ? "Hide" : "Show"} Details
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="space-y-1.5 mb-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="size-3.5 text-gold mt-0.5 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Price grid */}
      <div className="space-y-1 mb-4">
        {prices.map((p) => (
          <div key={p.label} className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{p.label}</span>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-muted-foreground/60">{p.duration}</span>
              <span className="font-bold tabular-nums"><PriceLabel price={p.price} /></span>
            </div>
          </div>
        ))}
      </div>
      <BookBtn href={bookHref}>
        {bookLabel} <ArrowRight className="size-4" />
      </BookBtn>
    </div>
  );
}

/* ── main page ───────────────────────────────────────────────────────── */
export function MenuPage() {
  const { config } = useSiteConfig();

  /* Booking URLs: each package opens its own page on the ProWorx booking system */
  const OPS = "https://ops.proworxdetailing.com/schedule";

  // Inside & Out
  const bookStdIO    = config["widgetUrl:standard-inside-out"] || `${OPS}/standard-inside-and-out`;

  // Interior Only
  const bookStdInt   = config["widgetUrl:standard-interior"] || `${OPS}/interior-only-detail`;

  // Exterior Only
  const bookStdExt   = config["widgetUrl:standard-exterior"] || `${OPS}/exterior-only-detail`;

  // Other widgets
  const bookMain = bookStdIO; // fallback for "Build Your Package" CTAs
  const bookPaint = config["widgetUrl:paint-correction-cta"] || config.bookingUrlPaintCorrection || OPS;
  const ceramicFallback = config.ceramicDepositUrl || "https://ops.proworxdetailing.com/schedule";
  const bookCeramic1yr = config.ceramicDeposit1yr || ceramicFallback;
  const bookCeramic3yr = config.ceramicDeposit3yr || ceramicFallback;
  const bookCeramicInfinite1 = config.ceramicDepositInfinite1 || ceramicFallback;
  const bookCeramicInfinite2 = config.ceramicDepositInfinite2 || ceramicFallback;
  // Subscription plan type state for memberships section
  const [menuPlanType, setMenuPlanType] = useState<SubscriptionPlanType>("inside-out");
  const menuPlans = usePlanPrices();
  const [menuBilling, setMenuBilling] = useState<"monthly" | "yearly">("monthly");
  const [menuSize, setMenuSize] = useState<string>("coupe");
  const phoneLink = config.phoneLink || "tel:+19802721903";

  const NAV = [
    { id: "inside-out", label: "Inside & Out" },
    { id: "interior", label: "Interior" },
    { id: "exterior", label: "Exterior" },
    { id: "addons", label: "Add-Ons" },
    { id: "paint", label: "Paint Correction" },
    { id: "ceramic", label: "Ceramic" },
    { id: "memberships", label: "Memberships" },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <PageSEO
        title="Service Menu & Pricing — ProWorx Mobile Detailing"
        description="Browse our full service menu with pricing. Interior, exterior, full detail, paint correction, ceramic coating & monthly plans. Book directly online."
        keywords="auto detailing pricing Charlotte NC, mobile detailing service menu, car detail prices, ceramic coating cost Charlotte"
      />

      {/* Hero — compact for mobile */}
      <div className="bg-gradient-to-b from-card to-background pt-8 pb-4 px-4">
        <div className="container max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-semibold mb-4">
            <Sparkles className="size-3" />
            GYEON & IGL Certified · 12+ Years · 5.0★
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            Service Menu <span className="text-gradient-gold">& Pricing</span>
          </h1>
          <p className="text-sm text-muted-foreground mb-4">
            Charlotte, NC & surrounding areas · Fully mobile — we come to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
            <BookBtn href={bookMain}>Build Your Package <ArrowRight className="size-4" /></BookBtn>
            <BookBtn href={phoneLink} variant="outline"><Phone className="size-4" /> (980) 272-1903</BookBtn>
          </div>
        </div>
      </div>

      {/* Sticky nav */}
      <div className="sticky top-[64px] z-30 bg-background/95 backdrop-blur border-b border-border">
        <div className="container max-w-3xl">
          <nav className="flex overflow-x-auto gap-1 py-2 scrollbar-hide -mx-2 px-2">
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" })}
                className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold text-muted-foreground hover:text-gold hover:bg-gold/10 transition-colors whitespace-nowrap"
              >
                {n.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="container max-w-3xl px-4">

        {/* Vehicle size guide - compact */}
        <div className="mt-6 rounded-xl bg-card/50 border border-border p-4 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground mb-1">Vehicle Size Guide</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
            <span><strong className="text-foreground">Sedan / Coupe:</strong> Camry, Civic, Model 3, Supra</span>
            <span><strong className="text-foreground">Sm SUV / Truck:</strong> RAV4, CR-V, Ranger, Model Y</span>
            <span><strong className="text-foreground">Lg SUV / Truck:</strong> Tahoe, Escalade, F-150, RAM</span>
            <span><strong className="text-foreground">Van:</strong> Odyssey, Sprinter, Transit, Sienna</span>
          </div>
        </div>

        {/* ═══ INSIDE & OUT ═══ */}
        <Section id="inside-out">
          <SectionHeader
            label="Full Service"
            title="Inside & Out"
            subtitle="Full-vehicle detail — interior + exterior combined."
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <TierCard
              name="Standard Inside & Out"
              badge="Best Value"
              description="A full-vehicle refresh combining interior and exterior services into one streamlined appointment."
              features={[
                "Full interior vacuum (carpets, seats, crevices)",
                "Wipe-down of all interior surfaces",
                "Interior glass cleaning",
                "Hand wash with foam pre-treatment",
                "Wheels & tires cleaned and dressed",
                "Exterior glass cleaned",
                "Light spray wax & tire shine",
              ]}
              prices={[
                { label: "Sedan", duration: "3h", price: "$@@io.sedan@@" },
                { label: "Sm SUV/Truck", duration: "3h 30m", price: "$@@io.suv@@" },
                { label: "Lg SUV/Truck", duration: "4h", price: "$@@io.xl@@" },
                { label: "Van", duration: "4h 30m", price: "$@@io.van@@" },
              ]}
              bookHref={bookStdIO}
            />

          </div>
          <p className="text-[10px] text-muted-foreground/60 mt-3">Pet Hair Fee: Additional time charged at base rate. Condition surcharge may apply for neglected vehicles.</p>
          <StartingPriceNote />
        </Section>

        <div className="border-t border-border" />

        {/* ═══ INTERIOR ONLY ═══ */}
        <Section id="interior">
          <SectionHeader
            label="Interior Only"
            title="Interior Packages"
            subtitle="Comprehensive interior reset for daily-driven vehicles."
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <TierCard
              name="Standard Interior"
              badge="Best Value"
              description="A comprehensive interior reset for daily-driven vehicles, restoring cleanliness without heavy restoration services."
              features={[
                "Full interior vacuum (carpets, seats, crevices)",
                "Wipe-down of all interior surfaces",
                "Door panels, cupholders, center console & vents",
                "Interior glass cleaning",
                "Light stain treatment (as applicable)",
              ]}
              prices={[
                { label: "Sedan", duration: "2h", price: "$@@int.sedan@@" },
                { label: "Sm SUV/Truck", duration: "2h 30m", price: "$@@int.suv@@" },
                { label: "Lg SUV/Truck", duration: "3h", price: "$@@int.xl@@" },
                { label: "Van", duration: "3h 30m", price: "$@@int.van@@" },
              ]}
              bookHref={bookStdInt}
            />

          </div>
          <StartingPriceNote />
        </Section>

        <div className="border-t border-border" />

        {/* ═══ EXTERIOR ONLY ═══ */}
        <Section id="exterior">
          <SectionHeader
            label="Exterior Only"
            title="Exterior Packages"
            subtitle="Professional exterior care — all mobile at your location."
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <TierCard
              name="Standard Exterior"
              badge="Best Value"
              description="Designed for well-maintained vehicles that need a professional exterior refresh and protection."
              features={[
                "Hand wash with foam pre-treatment",
                "Wheels & tires cleaned and dressed",
                "Exterior glass cleaned",
                "Light spray wax for shine & short-term protection",
              ]}
              prices={[
                { label: "Sedan", duration: "1h 15m", price: "$@@ext.sedan@@" },
                { label: "Sm SUV/Truck", duration: "1h 30m", price: "$@@ext.suv@@" },
                { label: "Lg SUV/Truck/Van", duration: "1h 45m", price: "$@@ext.xl@@" },
              ]}
              bookHref={bookStdExt}
            />

          </div>
          <StartingPriceNote />
        </Section>

        <div className="border-t border-border" />

        {/* ═══ ADD-ONS ═══ */}
        <Section id="addons">
          <SectionHeader
            label="Customize"
            title="Add-On Services"
            subtitle="Enhance any package with additional services and ceramic protection products."
          />
          <AddOnGroup title="Interior Add-Ons" items={[
            { name: "Hot Water Extraction / Shampoo", price: "$100" },
            { name: "Pet Hair Removal", price: "$80" },
            { name: "Steam Cleaning", price: "$60" },
            { name: "Stain Removal (Targeted)", price: "$45" },
            { name: "Odor / Ozone Treatment", price: "$45" },
            { name: "UV Protection (Dash & Trim)", price: "$40" },
            { name: "Leather Deep Clean & Condition", price: "$25" },
            { name: "Premium Fragrance", price: "$20" },
          ]} />
          <AddOnGroup title="Exterior Add-Ons" items={[
            { name: "Headlight Restoration + UV Sealant", price: "$80" },
            { name: "Wheel Polishing & Protection", price: "$80" },
            { name: "Trim Restoration", price: "$80" },
            { name: "Glass Polishing", price: "$80" },
            { name: "Full Engine Bay Detail", price: "$80" },
            { name: "Basic Engine Bay", price: "$40" },
            { name: "Iron Decontamination (Wheels)", price: "$40" },
          ]} />
          <AddOnGroup title="Ceramic Add-Ons" items={[
            { name: "GYEON Can Coat Pro EVO — Spray Ceramic (12–18 mo)", price: "$149" },
            { name: "GYEON View — Windshield Ceramic", price: "$120" },
            { name: "Convertible Top Protection", price: "$100" },
            { name: "Fabric Protection / Weather Guard", price: "$80" },
            { name: "GYEON Leather Shield", price: "$175" },
            { name: "GYEON Fabric Coat", price: "$125" },
            { name: "Rain Repellent Glass Treatment", price: "$40" },
            { name: "Ceramic Tire Dressing", price: "$20" },
          ]} />
          <AddOnGroup title="Paint Protection Add-Ons" items={[
            { name: "Ceramic Wax (~12 months)", price: "$120" },
            { name: "Paint Sealant (~6 months)", price: "$80" },
            { name: "Carnauba Wax (~3 months)", price: "$60" },
          ]} />
          <StartingPriceNote />
          <div className="mt-4">
            <BookBtn href={bookMain}>Build Your Package <ArrowRight className="size-4" /></BookBtn>
          </div>
        </Section>

        <div className="border-t border-border" />

        {/* ═══ PAINT CORRECTION ═══ */}
        <Section id="paint">
          <SectionHeader
            label="Specialty"
            title="Paint Correction"
            subtitle="Multi-stage machine polishing to remove swirls, scratches & oxidation. Includes a prep wash of the surfaces being polished. Clay bar and wax or ceramic protection available as add-ons."
          />
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                name: "1-Step Enhancement",
                defect: "~60–70% Defect Removal",
                desc: "Removes light swirls and minor imperfections. Restores depth and gloss for vehicles in good condition.",
                prices: [
                  { label: "Compact 2-Door", price: "$684" },
                  { label: "Midsize Sedan", price: "$912" },
                  { label: "SUV / Truck", price: "$1,140" },
                ],
              },
              {
                name: "2-Step Correction",
                defect: "~85–95% Defect Removal",
                desc: "Compounding stage to remove deeper scratches and heavy swirl marks, followed by fine polish for a mirror finish.",
                prices: [
                  { label: "Compact 2-Door", price: "$1,140" },
                  { label: "Midsize Sedan", price: "$1,368" },
                  { label: "SUV / Truck", price: "$1,596" },
                ],
                popular: true,
              },
              {
                name: "Multi-Stage",
                defect: "~95–99% Defect Removal",
                desc: "Our most thorough correction process with multiple cutting and polishing stages. Transforms neglected paint to showroom quality.",
                prices: [
                  { label: "Compact 2-Door", price: "$1,938" },
                  { label: "Midsize Sedan", price: "$2,280" },
                  { label: "SUV / Truck", price: "$2,736" },
                ],
              },
            ].map((pkg) => (
              <div key={pkg.name} className={`rounded-2xl bg-card border p-5 ${pkg.popular ? "border-gold" : "border-border"}`}>
                <h3 className="font-bold text-base mb-1">{pkg.name}</h3>
                <p className="text-xs font-semibold text-gold mb-2">{pkg.defect}</p>
                <p className="text-xs text-muted-foreground mb-4">{pkg.desc}</p>
                <div className="space-y-1 mb-4">
                  {pkg.prices.map((p) => (
                    <div key={p.label} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{p.label}</span>
                      <span className="font-bold"><PriceLabel price={p.price} /></span>
                    </div>
                  ))}
                </div>
                <BookBtn href={bookPaint}>Book Now <ArrowRight className="size-4" /></BookBtn>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60 mt-3">Drop-off required. Includes before & after documentation. Combo pricing available with ceramic coating — ask us!</p>
          <p className="text-xs text-gold/80 mt-2 font-medium">💳 Pay over time with Affirm: choose Affirm at checkout when you pay your invoice. Subject to approval.</p>
        </Section>

        <div className="border-t border-border" />

        {/* ═══ CERAMIC COATING ═══ */}
        <Section id="ceramic">
          <SectionHeader
            label="Certified Protection"
            title="Ceramic Coating"
            subtitle="Professional-grade GYEON ceramic coatings by a certified installer. Each includes a decontamination pre-wash & panel prep spray. Polishing requires separate paint correction. Reserve with just 30% down."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                name: "Q² One EVO",
                protection: "1-Year",
                price: "$499",
                deposit: "~$150",
                depositUrl: bookCeramic1yr,
                features: [
                  "Prep wash & decontamination",
                  "Panel prep spray",
                  "Single-layer GYEON Q² One EVO",
                  "Hydrophobic + UV shield",
                  "1-year manufacturer warranty",
                ],
              },
              {
                name: "Q² Pure EVO",
                protection: "3-Year",
                price: "$749",
                deposit: "~$225",
                depositUrl: bookCeramic3yr,
                popular: true,
                features: [
                  "Prep wash & decontamination",
                  "Panel prep spray",
                  "GYEON Q² Pure EVO professional coating",
                  "Superior chemical & UV resistance",
                  "3-year warranty + annual inspection",
                ],
              },
              {
                name: "Infinite Type 1",
                protection: "Lifetime*",
                price: "$1,799",
                deposit: "~$540",
                depositUrl: bookCeramicInfinite1,
                features: [
                  "Prep wash & decontamination",
                  "Panel prep spray",
                  "GYEON Infinite Base Type 1 — fluoro-modified polysilazane",
                  "Extreme chemical resistance & self-cleaning",
                  "Lifetime warranty* + biennial maintenance",
                ],
              },
              {
                name: "Infinite Type 1 + 2",
                protection: "Lifetime*",
                price: "$2,199",
                deposit: "~$660",
                depositUrl: bookCeramicInfinite2,
                features: [
                  "Prep wash & decontamination",
                  "Panel prep spray",
                  "GYEON Infinite Base Type 1 + Type 2 TopCoat",
                  "Maximum gloss, depth & watermark resistance",
                  "Dual-layer ultimate protection",
                  "Lifetime warranty* + biennial maintenance",
                ],
              },
            ].map((pkg) => (
              <div key={pkg.name} className={`rounded-2xl bg-card border p-5 relative ${pkg.popular ? "border-gold shadow-lg shadow-gold/10" : "border-border"}`}>
                {pkg.popular && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gold text-gold-foreground text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="size-4 text-gold" />
                  <h3 className="font-bold text-base">{pkg.name}</h3>
                </div>
                <p className="text-xs font-semibold text-gold mb-2">{pkg.protection} Protection</p>
                <p className="text-2xl font-black mb-0.5"><PriceLabel price={pkg.price} /></p>
                <p className="text-[10px] text-muted-foreground mb-4">30% deposit ({pkg.deposit}) to reserve</p>
                <ul className="space-y-1.5 mb-4">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="size-3.5 text-gold mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <BookBtn href={pkg.depositUrl} onClick={() => trackCeramicDepositClick(pkg.name, pkg.depositUrl)}>Reserve with 30% Down <ArrowRight className="size-4" /></BookBtn>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60 mt-3">*Lifetime warranty requires maintenance every 24 months with a GYEON Certified Detailer; 5-year base warranty without. Pricing varies by vehicle size. Drop-off required.</p>
          <p className="text-xs text-gold/80 mt-2 font-medium">💳 Pay over time with Affirm: choose Affirm at checkout when you pay your invoice. Subject to approval.</p>
        </Section>

        <div className="border-t border-border" />

        {/* ═══ MEMBERSHIPS — Plan Type + Vehicle Size (Monthly Only) ═══ */}
        <Section id="memberships">
          <SectionHeader
            label="Maintenance Plans"
            title={SUBSCRIPTION_PLANS[menuPlanType].shortName}
            subtitle="Choose your plan type and vehicle size. Pay monthly and cancel anytime, or pay yearly."
          />
          {(() => {
            // Plan prices and the yearly option come from the ProWorx Ops app (see src/lib/planPrices.ts).
            const tiersFor = (pt: SubscriptionPlanType) => planTiers(menuPlans, pt === "exterior" ? "exterior" : "full");
            const tiers = tiersFor(menuPlanType);
            const badge = yearlyBadge(menuPlans.annual);
            const yearly = menuBilling === "yearly" && !!badge;
            const activeTier = tiers.find((t) => t.key === menuSize) || tiers[0];
            const currentMenuPlan = SUBSCRIPTION_PLANS[menuPlanType];
            const checkoutUrl = getCheckoutUrl(menuPlanType);
            return (
              <div>
                {/* Plan type selector */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {PLAN_TYPE_ORDER.map((pt) => {
                    const plan = SUBSCRIPTION_PLANS[pt];
                    return (
                      <button
                        key={pt}
                        onClick={() => {
                          setMenuPlanType(pt);
                          const newTiers = tiersFor(pt);
                          if (!newTiers.some((t) => t.key === menuSize)) setMenuSize(newTiers[0].key);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                          menuPlanType === pt
                            ? "bg-gold-dark text-gold-foreground shadow-sm"
                            : "bg-card border border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {plan.shortName}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-muted-foreground mb-5">{currentMenuPlan.description}</p>
                {/* Vehicle size selector */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {tiers.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => setMenuSize(t.key)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${menuSize === t.key ? "bg-gold-dark text-gold-foreground shadow-sm" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                {/* Monthly / yearly */}
                {badge && (
                  <div className="inline-flex rounded-xl border border-border bg-card p-1 mb-5">
                    {(["monthly", "yearly"] as const).map((b) => (
                      <button key={b} onClick={() => setMenuBilling(b)} className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${menuBilling === b ? "bg-gold-dark text-gold-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                        {b === "monthly" ? "Monthly" : `Yearly · ${badge}`}
                      </button>
                    ))}
                  </div>
                )}
                {/* Price card */}
                <div className="max-w-sm rounded-2xl bg-card border-2 border-gold shadow-lg shadow-gold/10 p-5 relative">
                  <div className="absolute -top-2.5 left-4 px-3 py-0.5 bg-gold text-gold-foreground text-[10px] font-bold rounded-full uppercase tracking-wider">{yearly ? "Billed Yearly" : "Billed Monthly"}</div>
                  <h3 className="font-bold text-base mt-1 mb-1">{activeTier.label}</h3>
                  <p className="text-2xl font-black mb-1"><PriceLabel price={`$${(yearly ? activeTier.yearly : activeTier.monthly).toLocaleString("en-US")}`} suffix={<span className="text-sm font-normal text-muted-foreground">{yearly ? "/year" : "/month"}</span>} /></p>
                  {yearly && <p className="text-xs font-semibold text-gold mb-1">{menuPlans.annual.promo ? `Includes ${menuPlans.annual.promo}` : `Save $${activeTier.saved.toLocaleString("en-US")} (${menuPlans.annual.pct}%)`}</p>}
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">{yearly ? `Pay once for 12 monthly visits.${menuPlans.annual.promo ? ` While this promotion runs, yearly plans come with ${menuPlans.annual.promo} instead of the yearly discount.` : ""}` : "Billing starts the 1st of the month following signup — you're never charged twice in your first month."}</p>
                  <BookBtn href={checkoutUrl} onClick={() => trackSubscribeClick(`${currentMenuPlan.shortName} ${yearly ? "Yearly" : "Monthly"}`, checkoutUrl)}>Subscribe <ArrowRight className="size-4" /></BookBtn>
                </div>
                <StartingPriceNote />
              </div>
            );
          })()}
        </Section>

        <div className="border-t border-border" />

        {/* ═══ CONTACT CTA ═══ */}
        <section className="py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-3">
            Ready to <span className="text-gradient-gold">Get Started</span>?
          </h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Book online or call us for a free consultation. We'll recommend the perfect package for your vehicle.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <BookBtn href={bookMain}>Build Your Package <ArrowRight className="size-4" /></BookBtn>
            <BookBtn href={phoneLink} variant="outline"><Phone className="size-4" /> (980) 272-1903</BookBtn>
          </div>
          <div className="text-xs text-muted-foreground space-y-1">
            <p><strong className="text-foreground">Hours:</strong> Mon–Fri 9:30AM–6PM · Sat 9:30AM–3PM · Sun Closed</p>
            <p><strong className="text-foreground">Email:</strong> detailing@proworxdetailing.com</p>
            <p><strong className="text-foreground">Areas:</strong> Charlotte, Waxhaw, Matthews, Ballantyne, SouthPark, Indian Trail, Mint Hill, Pineville & more</p>
            <p className="pt-2 text-muted-foreground/50">Pay over time: choose Affirm at checkout when you pay your invoice</p>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ── add-on group ────────────────────────────────────────────────────── */
function AddOnGroup({ title, items }: { title: string; items: { name: string; price: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-2 text-left"
      >
        <span className="text-xs font-bold text-gold uppercase tracking-[0.15em]">{title}</span>
        <ChevronDown className={`size-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pb-2">
          {items.map((item) => (
            <div key={item.name} className="flex items-center justify-between rounded-lg bg-card/50 border border-border px-3 py-2">
              <span className="text-xs font-medium">{item.name}</span>
              <span className="text-sm font-bold text-gold ml-2 shrink-0"><PriceLabel price={item.price} /></span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
