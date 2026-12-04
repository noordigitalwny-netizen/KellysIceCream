import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS_INFO, SEASONAL_HOURS_DATA } from "@/lib/business-info";
import StatusBadge from "@/components/StatusBadge";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Car,
  Users,
  Dog,
  Accessibility,
  ExternalLink,
  Calendar,
  Sparkles,
  ShieldCheck,
  Compass,
  UtensilsCrossed,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Plan Your Visit | Hours, Location & Directions | Kelly's Ice Cream",
  description:
    "Visit Kelly's Ice Cream at 4325 North Delaware Drive (Route 611) in Mt. Bethel, PA 18343. View complete seasonal hours (Spring, Summer, Fall), one-tap GPS directions, parking for trailers/gear, outdoor picnic seating, and pup-friendly policies.",
};

export default function VisitPage() {
  // Page-specific LocalBusiness & Restaurant JSON-LD schema
  const visitJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "IceCreamShop"],
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    url: "https://kellysicecream.com/visit",
    image: "https://kellysicecream.com/og-image.jpg",
    logo: "https://kellysicecream.com/kellys-logo-circle.png",
    telephone: BUSINESS_INFO.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-06-01",
        validThrough: "2026-08-31",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-04-01",
        validThrough: "2026-05-31",
        dayOfWeek: ["Wednesday", "Thursday", "Friday"],
        opens: "16:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-04-01",
        validThrough: "2026-05-31",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "11:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-09-01",
        validThrough: "2026-10-31",
        dayOfWeek: ["Wednesday", "Thursday", "Friday"],
        opens: "16:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-09-01",
        validThrough: "2026-10-31",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "11:00",
        closes: "21:00",
      },
    ],
    servesCuisine: ["Ice Cream", "American", "Burgers", "Desserts", "Sundaes"],
    priceRange: "$$",
    paymentAccepted: "Cash, Credit Card",
    acceptsReservations: false,
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Outdoor Seating",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Parking Available",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Wheelchair Accessible",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Dog Friendly Lawn",
        value: true,
      },
    ],
  };

  const scheduleDays = [
    { day: "Monday", spring: "Closed", summer: "11:00 AM – 9:00 PM", fall: "Closed" },
    { day: "Tuesday", spring: "Closed", summer: "11:00 AM – 9:00 PM", fall: "Closed" },
    { day: "Wednesday", spring: "4:00 PM – 9:00 PM", summer: "11:00 AM – 9:00 PM", fall: "4:00 PM – 9:00 PM" },
    { day: "Thursday", spring: "4:00 PM – 9:00 PM", summer: "11:00 AM – 9:00 PM", fall: "4:00 PM – 9:00 PM" },
    { day: "Friday", spring: "4:00 PM – 9:00 PM", summer: "11:00 AM – 9:00 PM", fall: "4:00 PM – 9:00 PM" },
    { day: "Saturday", spring: "11:00 AM – 9:00 PM", summer: "11:00 AM – 9:00 PM", fall: "11:00 AM – 9:00 PM" },
    { day: "Sunday", spring: "11:00 AM – 9:00 PM", summer: "11:00 AM – 9:00 PM", fall: "11:00 AM – 9:00 PM" },
  ];

  const regionalProximity = [
    { location: "Portland, PA & River Footbridge", drive: "5 minutes north on PA-611" },
    { location: "Bangor, PA (Historic Slate Belt)", drive: "8 minutes west via Route 512" },
    { location: "Delaware Water Gap & Appalachian Trail", drive: "10 minutes north on PA-611" },
    { location: "Martins Creek & River Access", drive: "8 minutes south on PA-611" },
    { location: "Stroudsburg & Pocono Foothills", drive: "20 minutes north via I-80 / PA-611" },
    { location: "Easton & Lehigh Valley", drive: "25 minutes south via PA-611" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(visitJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* =========================================================================
            1. HEADER WITH CIRCULAR LOGO & DIRECT ACTIONS
           ========================================================================= */}
        <div className="border-b border-farmhouse-cream-border pb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <Link href="/" className="flex-shrink-0 group">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-farmhouse-cream-border bg-white shadow-md group-hover:scale-105 transition-transform">
                <Image
                  src="/kellys-logo-circle.png"
                  alt="Kelly's Ice Cream Circular Logo - EST. 1990"
                  fill
                  sizes="(max-width: 640px) 80px, 96px"
                  className="object-cover"
                  priority
                />
              </div>
            </Link>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <StatusBadge showHours={true} />
                <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-farmhouse-berry bg-farmhouse-berry/10 px-2.5 py-0.5 rounded-full border border-farmhouse-berry/20">
                  EST. 1990 • Serving Sundaes &amp; Smiles!
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-farmhouse-slate-dark tracking-tight">
                Plan Your Visit
              </h1>
              <p className="text-sm sm:text-base text-farmhouse-slate/80 mt-1 max-w-2xl leading-relaxed">
                Located at 4325 North Delaware Drive (Route 611) in Mt. Bethel, PA. Everything you need for an easy roadside stop — seasonal hours schedule, GPS directions, parking, and amenities.
              </p>
            </div>
          </div>

          {/* Quick One-Tap Actions Bar */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-farmhouse-river text-farmhouse-cream font-bold text-sm hover:bg-farmhouse-river-hover active:scale-[0.98] transition-all shadow-md"
            >
              <Navigation className="w-4 h-4 text-farmhouse-wood-light" />
              <span>Google Maps GPS</span>
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-bold text-sm hover:bg-farmhouse-cream-paper transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 text-farmhouse-rust" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>

            <a
              href={BUSINESS_INFO.appleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-2xl bg-white text-farmhouse-slate font-medium text-xs border border-farmhouse-cream-border hover:bg-farmhouse-cream transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-farmhouse-wood-warm" />
              <span>Apple Maps</span>
            </a>
          </div>
        </div>

        {/* =========================================================================
            2. COMPLETE SEASONAL HOURS SCHEDULE (CARDS & TABLE)
           ========================================================================= */}
        <div className="bg-farmhouse-cream-paper p-6 sm:p-10 rounded-3xl border border-farmhouse-cream-border space-y-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-farmhouse-cream-border">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-farmhouse-river/10 text-farmhouse-river">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-farmhouse-wood-warm block">
                  Official Operating Hours
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-farmhouse-slate-dark">
                  Seasonal Schedule (Spring, Summer, Fall &amp; Off-Season)
                </h2>
                <p className="text-xs text-farmhouse-slate/70">
                  Times in America/New_York (US Eastern Time)
                </p>
              </div>
            </div>

            <StatusBadge compact={false} showHours={false} />
          </div>

          {/* 4 Season Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Spring Hours */}
            <div className="p-5 rounded-2xl bg-white border border-farmhouse-cream-border shadow-sm flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                    Spring Hours
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-wood-dark bg-farmhouse-wood/15 px-2 py-0.5 rounded-full">
                    April &amp; May
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-farmhouse-slate">
                  <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border/70">
                    <span className="font-bold text-farmhouse-slate-dark block">Wed – Fri:</span>
                    <span>4:00 PM – 9:00 PM</span>
                  </div>
                  <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border/70">
                    <span className="font-bold text-farmhouse-slate-dark block">Sat &amp; Sun:</span>
                    <span>11:00 AM – 9:00 PM</span>
                  </div>
                  <p className="text-[11px] font-semibold text-farmhouse-rust pt-0.5">
                    Mon &amp; Tue: Closed
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-farmhouse-slate/60 block pt-2 border-t border-farmhouse-cream-border/60">
                Opening weekend kicks off our hard flavor season!
              </span>
            </div>

            {/* 2. Summer Hours (Peak) */}
            <div className="p-5 rounded-2xl bg-white border-2 border-farmhouse-river/40 shadow-sm flex flex-col justify-between space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-farmhouse-river/10 rounded-bl-3xl pointer-events-none" />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                    Summer Hours
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-river bg-farmhouse-river/15 px-2 py-0.5 rounded-full">
                    June – August
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-farmhouse-slate">
                  <div className="p-3 rounded-xl bg-farmhouse-river/10 border border-farmhouse-river/20 text-farmhouse-river-dark">
                    <span className="font-bold text-sm block">Every Single Day:</span>
                    <span className="font-extrabold text-base">11:00 AM – 9:00 PM</span>
                  </div>
                  <p className="text-[11px] font-semibold text-farmhouse-river">
                    Open 7 Days a Week
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-farmhouse-slate/60 block pt-2 border-t border-farmhouse-cream-border/60">
                Full crew, all 50+ flavors, and lunch/dinner grill running daily.
              </span>
            </div>

            {/* 3. Fall Hours */}
            <div className="p-5 rounded-2xl bg-white border border-farmhouse-cream-border shadow-sm flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                    Fall Hours
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-rust bg-farmhouse-rust/10 px-2 py-0.5 rounded-full">
                    Sept &amp; Oct
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-farmhouse-slate">
                  <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border/70">
                    <span className="font-bold text-farmhouse-slate-dark block">Wed – Fri:</span>
                    <span>4:00 PM – 9:00 PM</span>
                  </div>
                  <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border/70">
                    <span className="font-bold text-farmhouse-slate-dark block">Sat &amp; Sun:</span>
                    <span>11:00 AM – 9:00 PM</span>
                  </div>
                  <p className="text-[11px] font-semibold text-farmhouse-rust pt-0.5">
                    Mon &amp; Tue: Closed
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-farmhouse-slate/60 block pt-2 border-t border-farmhouse-cream-border/60">
                Scenic autumn foliage byway drives &amp; pumpkin treats.
              </span>
            </div>

            {/* 4. Off-Season */}
            <div className="p-5 rounded-2xl bg-farmhouse-cream/70 border border-farmhouse-cream-border shadow-sm flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                    Off-Season
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-slate/60 bg-farmhouse-slate/10 px-2 py-0.5 rounded-full">
                    Nov – March
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/80 border border-farmhouse-cream-border text-xs text-farmhouse-slate space-y-1">
                  <span className="font-bold text-farmhouse-slate-dark block">
                    Closed for the Season
                  </span>
                  <span className="text-[11px] text-farmhouse-river font-semibold">
                    Reopening in April!
                  </span>
                </div>
              </div>
              <span className="text-[11px] text-farmhouse-slate/60 block pt-2 border-t border-farmhouse-cream-border/60">
                Equipment sanitation, kitchen maintenance &amp; recipe testing.
              </span>
            </div>
          </div>

          {/* Structured Day-by-Day Hours Table */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                Day-by-Day Seasonal Hours Comparison Table
              </h3>
              <span className="text-xs text-farmhouse-slate/60">
                7-Day Weekly Breakdown
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-farmhouse-cream-border bg-white shadow-sm">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-farmhouse-cream-paper border-b border-farmhouse-cream-border text-farmhouse-slate-dark font-serif font-bold text-sm">
                    <th className="p-3 sm:p-4">Day of Week</th>
                    <th className="p-3 sm:p-4">Spring (Apr &amp; May)</th>
                    <th className="p-3 sm:p-4 bg-farmhouse-river/5">Summer (Jun – Aug)</th>
                    <th className="p-3 sm:p-4">Fall (Sep &amp; Oct)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-farmhouse-cream-border/60">
                  {scheduleDays.map((row, idx) => (
                    <tr key={idx} className="hover:bg-farmhouse-cream/40 transition-colors">
                      <td className="p-3 sm:p-4 font-bold text-farmhouse-slate-dark">
                        {row.day}
                      </td>
                      <td className={`p-3 sm:p-4 ${row.spring === "Closed" ? "text-farmhouse-rust font-semibold" : "text-farmhouse-slate"}`}>
                        {row.spring}
                      </td>
                      <td className="p-3 sm:p-4 font-bold text-farmhouse-river bg-farmhouse-river/5">
                        {row.summer}
                      </td>
                      <td className={`p-3 sm:p-4 ${row.fall === "Closed" ? "text-farmhouse-rust font-semibold" : "text-farmhouse-slate"}`}>
                        {row.fall}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Kitchen Cut-off Note */}
            <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-farmhouse-river/10 border border-farmhouse-river/20 text-xs text-farmhouse-slate">
              <AlertCircle className="w-4 h-4 text-farmhouse-river flex-shrink-0" />
              <span>
                <strong>Hot Grill Food Cut-Off:</strong> The hot grill (burgers, hot dogs, fries, wraps) closes <strong>30 minutes prior to parlor closing time</strong> each evening. Ice cream scoops, cones, and sundaes are served right up until closing.
              </span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            3. LOCATION, DIRECTIONS & REGIONAL PROXIMITY
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Location & Contact (6 cols) */}
          <div className="lg:col-span-6 bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border border-farmhouse-cream-border space-y-6 shadow-sm">
            <div className="flex items-center gap-3 pb-4 border-b border-farmhouse-cream-border">
              <div className="p-3 rounded-2xl bg-farmhouse-wood/20 text-farmhouse-wood-dark">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-wood-warm block">
                  Find Us on Route 611
                </span>
                <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
                  Parlor Address &amp; Contact
                </h2>
              </div>
            </div>

            <div className="space-y-4 text-sm text-farmhouse-slate">
              <div className="bg-white p-4 rounded-2xl border border-farmhouse-cream-border space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate/60 block">
                  Physical Address:
                </span>
                <p className="font-serif text-xl font-bold text-farmhouse-slate-dark">
                  {BUSINESS_INFO.address.street}
                </p>
                <p className="text-farmhouse-slate/85">
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.zip}
                </p>
                <span className="text-xs font-semibold text-farmhouse-river block pt-1">
                  Upper Mount Bethel Township • Northampton County
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-farmhouse-cream-border space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate/60 block">
                  Parlor Phone:
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-farmhouse-river text-farmhouse-cream font-bold text-sm hover:bg-farmhouse-river-hover transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-farmhouse-wood-light" />
                    <span>{BUSINESS_INFO.phone}</span>
                  </a>
                  <span className="text-xs text-farmhouse-slate/70">
                    Call for daily flavor availability or custom cake orders
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark block">
                  One-Tap GPS Navigation:
                </span>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <a
                    href={BUSINESS_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-bold text-center hover:bg-farmhouse-cream transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-farmhouse-slate/50" />
                  </a>
                  <a
                    href={BUSINESS_INFO.appleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-bold text-center hover:bg-farmhouse-cream transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    <span>Apple Maps</span>
                    <ExternalLink className="w-3 h-3 text-farmhouse-slate/50" />
                  </a>
                  <a
                    href={BUSINESS_INFO.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-bold text-center hover:bg-farmhouse-cream transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    <span>Waze GPS</span>
                    <ExternalLink className="w-3 h-3 text-farmhouse-slate/50" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Regional Proximity Guide (6 cols) */}
          <div className="lg:col-span-6 bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border border-farmhouse-cream-border space-y-6 shadow-sm">
            <div className="flex items-center gap-3 pb-4 border-b border-farmhouse-cream-border">
              <div className="p-3 rounded-2xl bg-farmhouse-river/10 text-farmhouse-river">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-wood-warm block">
                  Convenient Roadside Route
                </span>
                <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
                  Minutes from Regional Spots
                </h2>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              {regionalProximity.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white rounded-xl border border-farmhouse-cream-border/70 flex items-center justify-between gap-3 hover:border-farmhouse-river/30 transition-colors"
                >
                  <span className="font-bold text-farmhouse-slate-dark text-sm">
                    {item.location}
                  </span>
                  <span className="text-farmhouse-river font-semibold text-xs text-right flex-shrink-0">
                    {item.drive}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-farmhouse-cream-border flex items-center justify-between">
              <span className="text-xs text-farmhouse-slate/75">
                Planning a day on the river or hiking trails?
              </span>
              <Link
                href="/explore"
                className="font-bold text-xs text-farmhouse-river hover:underline inline-flex items-center gap-1"
              >
                <span>View Regional Itineraries →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* =========================================================================
            4. VISITOR AMENITIES & PARLOR POLICIES GRID
           ========================================================================= */}
        <div className="space-y-6 pt-4 border-t border-farmhouse-cream-border">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-farmhouse-wood-warm block mb-1">
              Parlor Amenities &amp; Policies
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-farmhouse-slate-dark">
              Everything for a Comfortable Roadside Stop
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Parking */}
            <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm hover:border-farmhouse-wood/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-farmhouse-wood/20 text-farmhouse-wood-dark flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                Pull-In Parking Lot
              </h3>
              <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
                Spacious surface parking lot located directly off North Delaware Drive (Route 611). Easily accommodates standard passenger vehicles, SUVs, kayak roof racks, boat trailers, and touring motorcycles.
              </p>
            </div>

            {/* Outdoor Seating */}
            <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm hover:border-farmhouse-river/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-farmhouse-river/10 text-farmhouse-river flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                Shaded Picnic Lawn
              </h3>
              <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
                Enjoy your treats outdoors at classic shaded wooden picnic benches across our grassy lawn and covered porch tables overlooking Northampton County country hills.
              </p>
            </div>

            {/* Accessibility */}
            <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm hover:border-farmhouse-slate/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-farmhouse-slate/10 text-farmhouse-slate-dark flex items-center justify-center">
                <Accessibility className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                Step-Free Accessibility
              </h3>
              <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
                Ground-level step-free order counter windows, smooth ramp access from parking, accessible ordering windows, and compliant picnic bench seating arrangements.
              </p>
            </div>

            {/* Pup Friendly */}
            <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm hover:border-farmhouse-berry/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-farmhouse-berry/15 text-farmhouse-berry-dark flex items-center justify-center">
                <Dog className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
                Pup-Friendly Lawn
              </h3>
              <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
                Well-behaved leashed dogs are always welcome on our grassy lawn! Ask our team at the order window for a complimentary <strong>Kelly&apos;s Pup Cup</strong> with fresh whipped cream and a dog biscuit.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            5. FOOTER CALL-TO-ACTION
           ========================================================================= */}
        <div className="bg-farmhouse-slate-dark text-farmhouse-cream rounded-3xl p-8 sm:p-10 shadow-lifted flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-farmhouse-wood-light block">
              Ready for Ice Cream?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-farmhouse-cream">
              See what we&apos;re scooping right now.
            </h3>
            <p className="text-xs sm:text-sm text-farmhouse-cream-paper/75">
              Browse over 50 homemade hard flavors churned on-site, plus lunch and dinner grill favorites.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/flavors"
              className="px-6 py-3.5 rounded-2xl bg-farmhouse-river text-farmhouse-cream font-bold text-sm hover:bg-farmhouse-river-hover transition-colors shadow-sm inline-flex items-center gap-2"
            >
              <span>Browse 50+ Flavors</span>
            </Link>
            <Link
              href="/menu"
              className="px-6 py-3.5 rounded-2xl bg-transparent border border-farmhouse-cream/30 text-farmhouse-cream font-bold text-sm hover:bg-white/10 transition-colors inline-flex items-center gap-2"
            >
              <span>Full Food Menu</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
