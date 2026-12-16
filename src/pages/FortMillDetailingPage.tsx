import { ArrowRight, CheckCircle2, MapPin, Phone, Shield, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { PageSEO } from "@/components/PageSEO";
import { Button } from "@/components/ui/button";
import { BookNowLink } from "@/components/BookNowLink";
import { BookingPriceNote, PriceLabel, StartingPriceNote } from "@/components/PricingDisclaimer";
import { CmsImg } from "@/components/CmsImg";
import { useSiteConfig } from "@/hooks/useCms";
import { RelatedCharlotteServices } from "@/components/RelatedCharlotteServices";

const NEIGHBORHOODS = [
  { name: "Fort Mill", desc: "Full-service mobile detailing throughout Fort Mill and downtown." },
  { name: "Tega Cay", desc: "Premium mobile detailing for lakeside living in Tega Cay." },
  { name: "Indian Land", desc: "Serving the fast-growing Indian Land community and Sun City." },
  { name: "Baxter Village", desc: "Convenient mobile service for Baxter Village and surrounding neighborhoods." },
  { name: "Riverwalk", desc: "Professional detailing for the Riverwalk community along the Catawba." },
  { name: "Lake Wylie", desc: "Mobile detailing available throughout Lake Wylie and south York County." },
];

const SERVICES_OVERVIEW = [
  { name: "Full Detail (Inside & Out)", price: "Starting at $@@io.sedan@@", desc: "Complete interior + exterior detail with spray wax protection." },
  { name: "Maintenance Plans", price: "Starting at $@@mp.exterior.min@@/month", desc: "Recurring Inside & Out or Exterior care on a set schedule, right at your door." },
  { name: "Exterior Detail", price: "Starting at $@@ext.sedan@@", desc: "Hand wash, wheel cleaning, tire dressing & spray wax." },
  { name: "Interior Detail", price: "Starting at $@@int.sedan@@", desc: "Full vacuum, surface wipe-down, glass cleaning & stain treatment." },
  { name: "Ceramic Coating", price: "Starting at $499", desc: "GYEON certified 1-year, 3-year & lifetime ceramic coating packages." },
  { name: "Paint Correction", price: "Starting at $684", desc: "Swirl removal, scratch repair & oxidation correction." },
];

export function FortMillDetailingPage() {
  const { config } = useSiteConfig();

  return (
    <div className="flex-1 flex flex-col">
      <PageSEO
        title="Mobile Detailing Fort Mill SC & Tega Cay"
        description="ProWorx Mobile Detailing serves Fort Mill, Tega Cay & Indian Land, SC. 5-star rated, GYEON certified. Ceramic coating & full detailing \u2014 we come to you!"
        keywords="Fort Mill SC mobile detailing, car detailing Fort Mill SC, auto detailing Tega Cay, Indian Land detailing, mobile car wash Fort Mill, ceramic coating Fort Mill SC, Lake Wylie detailing, mobile detailing near me Fort Mill"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "LocalBusiness",
              "@id": "https://www.proworxdetailing.com/mobile-detailing-fort-mill-sc#business",
              "name": "ProWorx Mobile Detailing \u2014 Fort Mill",
              "description": "Professional mobile auto detailing, ceramic coating & paint correction in Fort Mill, Tega Cay, Indian Land & Lake Wylie, SC.",
              "url": "https://www.proworxdetailing.com/mobile-detailing-fort-mill-sc",
              "telephone": "+19802721903",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "3008 Collaroy Rd",
                "addressLocality": "Waxhaw",
                "addressRegion": "NC",
                "postalCode": "28173",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 35.0074,
                "longitude": -80.9451
              },
              "areaServed": [
                { "@type": "City", "name": "Fort Mill", "sameAs": "https://en.wikipedia.org/wiki/Fort_Mill,_South_Carolina" },
                { "@type": "City", "name": "Tega Cay" },
                { "@type": "City", "name": "Indian Land" },
                { "@type": "City", "name": "Lake Wylie" }
              ],
              "openingHoursSpecification": [
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:30", "closes": "18:00" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:30", "closes": "15:00" }
              ],
              "priceRange": "$$",
              "image": "https://www.proworxdetailing.com/images/og-cover.jpg",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5",
                "reviewCount": "63",
                "bestRating": "5"
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.proworxdetailing.com/" },
                { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": "https://www.proworxdetailing.com/areas" },
                { "@type": "ListItem", "position": 3, "name": "Fort Mill, SC", "item": "https://www.proworxdetailing.com/mobile-detailing-fort-mill-sc" }
              ]
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "Does ProWorx serve Fort Mill, SC?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! ProWorx Mobile Detailing serves all of Fort Mill and surrounding York County areas including Tega Cay, Indian Land, Baxter Village, Riverwalk, and Lake Wylie. We\u2019re based in Waxhaw, NC \u2014 just across the state line." }},
                { "@type": "Question", "name": "How much does mobile detailing cost in Fort Mill?", "acceptedAnswer": { "@type": "Answer", "text": "Standard Inside & Out detailing starts at $@@io.sedan@@ for sedans. Exterior-only starts at $@@ext.sedan@@ and interior-only starts at $@@int.sedan@@. Maintenance plans start at $@@mp.exterior.min@@/month. Ceramic coating packages range from $499 to $2,199+." }},
                { "@type": "Question", "name": "Can I get ceramic coating in Fort Mill, SC?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. ProWorx is a certified GYEON and IGL ceramic coating installer. We offer 1-year ($499+), 3-year ($749+), 5-year class ($1,149+), and lifetime GYEON Infinite packages ($1,799+/$2,199+) with manufacturer warranties." }},
                { "@type": "Question", "name": "Does my price change in South Carolina?", "acceptedAnswer": { "@type": "Answer", "text": "Fort Mill and York County are part of our regular service area, just minutes from our base in Waxhaw, NC. Your final price is shown when you book and is based on your location, which covers the drive to you and the local sales tax." }}
              ]
            }
          ]
        }}
      />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <CmsImg slot="fortmill-hero" fallback="/images/porsche-van.jpg" alt="ProWorx mobile detailing van in Fort Mill SC" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50" />
        </div>
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-medium mb-6 backdrop-blur-sm">
              <MapPin className="size-3.5" />
              Serving Fort Mill, Tega Cay & Indian Land
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] mb-6">
              Mobile Detailing in{" "}
              <span className="text-gradient-gold">Fort Mill, SC</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              ProWorx brings premium mobile auto detailing across the state line to Fort Mill, Tega Cay, Indian Land, and Lake Wylie. Based in Waxhaw {"\u2014"} just minutes away {"\u2014"} we deliver 5-star, white-glove service right to your driveway.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gold-dark text-gold-foreground hover:bg-gold-dark/90 h-13 px-8 text-base font-bold" asChild>
                <BookNowLink>Book Your Detail <ArrowRight className="size-5" /></BookNowLink>
              </Button>
              <Button size="lg" variant="outline" className="h-13 px-8 text-base font-semibold border-gold/30 text-gold hover:bg-gold/10" asChild>
                <a href={config.phoneLink}><Phone className="size-5" /> {config.phone}</a>
              </Button>
            </div>
            <BookingPriceNote />
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Why Fort Mill Trusts ProWorx</h2>
            <p className="text-muted-foreground text-lg">
              Just across the state line in Waxhaw, NC {"\u2014"} we{"\u2019"}re your neighborhood mobile detailer.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              { icon: <Star className="size-5" />, title: "63+ Five-Star Reviews", desc: "Perfect 5.0 rating from real Charlotte-area customers on Google." },
              { icon: <Shield className="size-5" />, title: "Certified Installer", desc: "GYEON & IGL certified for professional ceramic coatings with warranties." },
              { icon: <MapPin className="size-5" />, title: "Minutes from Fort Mill", desc: "Based in Waxhaw, NC, right across the state line." },
              { icon: <CheckCircle2 className="size-5" />, title: "12+ Years Experience", desc: "Over a decade of professional auto detailing in the Charlotte metro." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-card border border-border p-6 text-center hover:border-gold/30 transition-colors">
                <div className="size-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold mx-auto mb-3">{item.icon}</div>
                <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Pricing */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Fort Mill Detailing Services & Pricing</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Full-service mobile detailing for Fort Mill and surrounding York County communities. Sedan pricing shown {"\u2014"} SUVs and trucks may vary.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES_OVERVIEW.map((svc) => (
                <div key={svc.name} className="rounded-2xl bg-card border border-border p-6 hover:border-gold/30 transition-colors">
                  <h3 className="font-bold text-base mb-1">{svc.name}</h3>
                  <p className="text-gold font-bold text-lg mb-2"><PriceLabel price={svc.price} /></p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                </div>
              ))}
            </div>
            <StartingPriceNote className="text-center" />
            <div className="mt-8 text-center">
              <Button className="bg-gold-dark text-gold-foreground hover:bg-gold-dark/90 font-bold" asChild>
                <Link to="/services">View Full Pricing <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Fort Mill & York County Areas We Serve</h2>
              <p className="text-muted-foreground text-lg">
                We bring our fully mobile setup to Fort Mill and every surrounding community.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {NEIGHBORHOODS.map((area) => (
                <div key={area.name} className="rounded-2xl bg-card border border-border p-6 hover:border-gold/30 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="size-4 text-gold" />
                    <h3 className="font-bold text-lg">{area.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{area.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ceramic Coating */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <CmsImg slot="fortmill-ceramic" fallback="/images/escalade-rear.jpg" alt="Ceramic coated vehicle in Fort Mill SC" className="rounded-2xl w-full aspect-[4/3] object-cover shadow-xl" />
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-medium mb-4">
                <Shield className="size-3" />
                GYEON Certified Installer
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Ceramic Coating in Fort Mill</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Protect your vehicle with professional ceramic coating from a certified GYEON and IGL installer. Our coatings include a decontamination pre-wash, panel prep spray, and come with a manufacturer warranty. We{"\u2019"}re right across the border from Fort Mill.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  { label: "1-Year Protection", price: "Starting at $499", name: "GYEON Q\u00B2 One EVO" },
                  { label: "3-Year Protection", price: "Starting at $749", name: "GYEON Q\u00B2 Pure EVO" },
                  { label: "Lifetime Protection*", price: "Starting at $1,799", name: "GYEON Infinite Type 1" },
                  { label: "Ultimate Lifetime*", price: "Starting at $2,199", name: "GYEON Infinite Type 1 + 2" },
                ].map((pkg) => (
                  <div key={pkg.label} className="flex items-center justify-between rounded-xl bg-card border border-border p-4">
                    <div>
                      <p className="font-semibold text-sm">{pkg.label}</p>
                      <p className="text-xs text-muted-foreground">{pkg.name}</p>
                    </div>
                    <p className="font-bold text-gold"><PriceLabel price={pkg.price} /></p>
                  </div>
                ))}
              </div>
              <Button className="bg-gold-dark text-gold-foreground hover:bg-gold-dark/90 font-bold" asChild>
                <Link to="/ceramic-coating">View Ceramic Packages <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10 text-center">Fort Mill Detailing FAQs</h2>
            <div className="space-y-6">
              {[
                { q: "Does ProWorx serve Fort Mill, SC?", a: "Yes! We serve all of Fort Mill and surrounding York County areas including Tega Cay, Indian Land, Baxter Village, Riverwalk, and Lake Wylie. We\u2019re based in Waxhaw, NC \u2014 just minutes across the state line." },
                { q: "Does my price change in South Carolina?", a: "Fort Mill and York County are part of our regular service area, and we service Fort Mill just as often as our Waxhaw and Charlotte-area customers. Like every booking, your final price is shown when you book and is based on your location, which covers the drive to you and the local sales tax." },
                { q: "How does mobile detailing work?", a: "We arrive at your Fort Mill location with everything we need \u2014 water, power, professional-grade products, and equipment. You don\u2019t need to provide anything. Just give us access to your vehicle, and we handle the rest." },
                { q: "Do I need to be home during the detail?", a: "Nope! Many of our Fort Mill customers leave their keys and go about their day. We\u2019ll text you before, during, and after so you always know what\u2019s happening." },
                { q: "Can you detail my boat at Lake Wylie?", a: "Absolutely! We offer full boat detailing for Lake Wylie, Tega Cay, and the surrounding area. From hull washing and oxidation removal to waxing and interior cleaning \u2014 we handle it all." },
              ].map((faq) => (
                <div key={faq.q} className="rounded-xl bg-card border border-border p-6">
                  <h3 className="font-bold text-base mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedCharlotteServices currentPath="/mobile-detailing-fort-mill-sc" />

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <CmsImg slot="fortmill-cta" fallback="/images/ferrari-side.jpg" alt="ProWorx mobile detailing in Fort Mill SC" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
        </div>
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">
            Ready for a <span className="text-gradient-gold">Showroom Finish</span> in Fort Mill?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book online or call us today. We{"\u2019"}ll come to your Fort Mill home or office with everything we need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gold-dark text-gold-foreground hover:bg-gold-dark/90 h-13 px-8 text-base font-bold" asChild>
              <BookNowLink>Book Your Detail <ArrowRight className="size-5" /></BookNowLink>
            </Button>
            <Button size="lg" variant="outline" className="h-13 px-8 text-base font-semibold border-gold/30 text-gold hover:bg-gold/10" asChild>
              <a href={config.phoneLink}><Phone className="size-5" /> {config.phone}</a>
            </Button>
          </div>
          <BookingPriceNote />
        </div>
      </section>
    </div>
  );
}
