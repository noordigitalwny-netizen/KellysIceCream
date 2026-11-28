import type { Metadata } from "next";
import Image from "next/image";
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
} from "lucide-react";

export const metadata: Metadata = {
  title: "Plan Your Visit | Hours, Location & Parking",
  description:
    "Find Kelly's Ice Cream on Route 611 in Mount Bethel, PA. Seasonal hours schedule (Spring, Summer, Fall, Off-Season), directions, parking, outdoor seating, and pup-friendly policies.",
};

export default function VisitPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header with Circular Logo Integration */}
      <div className="border-b border-farmhouse-cream-border pb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-farmhouse-wood/50 bg-white flex-shrink-0 shadow-md">
            <Image
              src="/kellys-logo.png"
              alt="Kelly's Ice Cream Circular Logo - Est. 1990"
              fill
              sizes="(max-width: 640px) 80px, 96px"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <StatusBadge showHours={true} />
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-farmhouse-slate-dark tracking-tight">
              Plan Your Visit
            </h1>
            <p className="text-sm sm:text-base text-farmhouse-slate/80 mt-1 max-w-2xl leading-relaxed">
              Serving sundaes and smiles on scenic Route 611 in Mount Bethel, PA. Everything you need for an easy stop — seasonal hours, directions, parking, and amenities.
            </p>
          </div>
        </div>

        {/* Quick GPS Launch */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={BUSINESS_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-farmhouse-river text-farmhouse-cream font-semibold text-sm hover:bg-farmhouse-river-hover transition-colors shadow-sm"
          >
            <Navigation className="w-4 h-4 text-farmhouse-wood-light" />
            <span>Google Maps GPS</span>
          </a>
          <a
            href={BUSINESS_INFO.appleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white text-farmhouse-slate-dark font-medium text-xs border border-farmhouse-cream-border hover:bg-farmhouse-cream-paper transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-farmhouse-wood-warm" />
            <span>Apple Maps</span>
          </a>
        </div>
      </div>

      {/* Main Seasonal Hours & Location Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Full Seasonal Schedule (7 cols) */}
        <div className="lg:col-span-7 bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border border-farmhouse-cream-border space-y-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-farmhouse-cream-border">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-farmhouse-river/10 text-farmhouse-river">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
                  Seasonal Hours Schedule
                </h2>
                <p className="text-xs text-farmhouse-slate/70">
                  America/New_York (US Eastern Time)
                </p>
              </div>
            </div>

            <StatusBadge compact={true} />
          </div>

          <div className="space-y-4">
            {/* Summer Hours */}
            <div className="p-4 rounded-2xl bg-white border border-farmhouse-cream-border shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-bold text-farmhouse-slate-dark">
                  Summer Hours (June – August)
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-river bg-farmhouse-river/10 px-2 py-0.5 rounded-full">
                  Peak Season
                </span>
              </div>
              <p className="text-xs text-farmhouse-slate/85 font-medium">
                Every Day: <strong>11:00 AM – 9:00 PM</strong>
              </p>
              <p className="text-[11px] text-farmhouse-slate/65">
                Open 7 days a week for river trips, local Little League games, and summer evening outings.
              </p>
            </div>

            {/* Spring Hours */}
            <div className="p-4 rounded-2xl bg-white border border-farmhouse-cream-border shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-bold text-farmhouse-slate-dark">
                  Spring Hours (April &amp; May)
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-wood-dark bg-farmhouse-wood/15 px-2 py-0.5 rounded-full">
                  Spring Opening
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-farmhouse-slate">
                <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border">
                  <span className="font-bold block text-farmhouse-slate-dark">Wednesday – Friday:</span>
                  <span>4:00 PM – 9:00 PM</span>
                </div>
                <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border">
                  <span className="font-bold block text-farmhouse-slate-dark">Saturday &amp; Sunday:</span>
                  <span>11:00 AM – 9:00 PM</span>
                </div>
              </div>
              <p className="text-[11px] text-farmhouse-rust font-semibold">
                Monday &amp; Tuesday: Closed
              </p>
            </div>

            {/* Fall Hours */}
            <div className="p-4 rounded-2xl bg-white border border-farmhouse-cream-border shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-bold text-farmhouse-slate-dark">
                  Fall Hours (September &amp; October)
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-rust bg-farmhouse-rust/10 px-2 py-0.5 rounded-full">
                  Foliage Season
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-farmhouse-slate">
                <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border">
                  <span className="font-bold block text-farmhouse-slate-dark">Wednesday – Friday:</span>
                  <span>4:00 PM – 9:00 PM</span>
                </div>
                <div className="p-2 rounded-lg bg-farmhouse-cream-paper border border-farmhouse-cream-border">
                  <span className="font-bold block text-farmhouse-slate-dark">Saturday &amp; Sunday:</span>
                  <span>11:00 AM – 9:00 PM</span>
                </div>
              </div>
              <p className="text-[11px] text-farmhouse-rust font-semibold">
                Monday &amp; Tuesday: Closed
              </p>
            </div>

            {/* Off-Season */}
            <div className="p-4 rounded-2xl bg-farmhouse-cream border border-farmhouse-cream-border space-y-1.5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-base font-bold text-farmhouse-slate-dark">
                  Off-Season (November – March)
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-slate/70 bg-farmhouse-slate/10 px-2 py-0.5 rounded-full">
                  Winter Break
                </span>
              </div>
              <p className="text-xs font-semibold text-farmhouse-slate-dark">
                Closed for the Season – Reopening in April
              </p>
              <p className="text-[11px] text-farmhouse-slate/75 leading-relaxed">
                Our kitchen deep-cleans, crafts our spring recipe calendar, and preps our small-batch batch freezers for opening weekend!
              </p>
            </div>
          </div>

          <div className="p-3.5 bg-farmhouse-river/10 rounded-xl border border-farmhouse-river/20 text-xs text-farmhouse-slate">
            <strong className="text-farmhouse-river-dark block mb-0.5">Kitchen Cut-Off Notice:</strong>
            Hot grill food and sandwiches close 30 minutes before parlor closing time each evening.
          </div>
        </div>

        {/* Location & Direct Contact (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Location Card */}
          <div className="bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border border-farmhouse-cream-border space-y-5 shadow-sm">
            <div className="flex items-center gap-2.5 pb-4 border-b border-farmhouse-cream-border">
              <div className="p-2.5 rounded-xl bg-farmhouse-wood/20 text-farmhouse-wood-dark">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
                  Parlor Location
                </h2>
                <p className="text-xs text-farmhouse-slate/70">
                  Delaware River Valley Scenic Byway
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-farmhouse-slate">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark block">
                  Physical Address:
                </span>
                <p className="font-serif text-lg font-bold text-farmhouse-slate-dark mt-0.5">
                  {BUSINESS_INFO.address.street}
                </p>
                <p className="text-farmhouse-slate/90">
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.zip}
                </p>
                <span className="text-xs text-farmhouse-river font-semibold block mt-1">
                  Located directly on PA-611 between Portland &amp; Martins Creek
                </span>
              </div>

              <div className="pt-2 border-t border-farmhouse-cream-border/70 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark block">
                  Telephone Contact:
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-farmhouse-river text-farmhouse-cream font-bold text-sm hover:bg-farmhouse-river-hover transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-farmhouse-wood-light" />
                    <span>{BUSINESS_INFO.phone}</span>
                  </a>
                  <span className="text-xs text-farmhouse-slate/60">
                    (Official Parlor Line)
                  </span>
                </div>
              </div>

              {/* Navigation Options */}
              <div className="pt-3 border-t border-farmhouse-cream-border/70 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark block">
                  Launch Map Directions:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href={BUSINESS_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-semibold text-center hover:bg-farmhouse-cream transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-farmhouse-slate/50" />
                  </a>
                  <a
                    href={BUSINESS_INFO.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-semibold text-center hover:bg-farmhouse-cream transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Waze GPS</span>
                    <ExternalLink className="w-3 h-3 text-farmhouse-slate/50" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Established Story Badge Card */}
          <div className="p-6 bg-farmhouse-slate-dark text-farmhouse-cream rounded-3xl border border-farmhouse-slate/60 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-farmhouse-wood-light text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Historic Mount Bethel Stop</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-farmhouse-cream">
              Serving Sundaes &amp; Smiles Since 1990
            </h3>
            <p className="text-xs text-farmhouse-cream-paper/80 leading-relaxed">
              For over three decades, Kelly&apos;s has been the go-to gathering place for generations of local families, Delaware River paddlers, and Appalachian Trail hikers.
            </p>
          </div>
        </div>
      </div>

      {/* Visitor Amenities & Policies Grid */}
      <div className="space-y-6 pt-4 border-t border-farmhouse-cream-border">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-farmhouse-wood-warm block mb-1">
            Parlor Experience
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-farmhouse-slate-dark">
            Visitor Amenities &amp; Policies
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Parking */}
          <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-farmhouse-wood/20 text-farmhouse-wood-dark flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
              Pull-In Parking
            </h3>
            <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
              Spacious surface parking lot directly off South Delaware Drive (PA-611). Accommodates standard cars, SUVs, boat trailers, kayak racks, and motorcycles.
            </p>
          </div>

          {/* Outdoor Seating */}
          <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-farmhouse-river/10 text-farmhouse-river flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
              Picnic Seating
            </h3>
            <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
              Enjoy your ice cream outdoors at shaded wooden picnic benches across our grassy lawn and covered porch tables overlooking the country hills.
            </p>
          </div>

          {/* Accessibility */}
          <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-farmhouse-slate/10 text-farmhouse-slate-dark flex items-center justify-center">
              <Accessibility className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
              Full Accessibility
            </h3>
            <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
              Ground-level step-free entrance, ramp access from parking, accessible ordering counter windows, and compliant picnic bench seating.
            </p>
          </div>

          {/* Pet Friendly */}
          <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-farmhouse-berry/15 text-farmhouse-berry-dark flex items-center justify-center">
              <Dog className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-farmhouse-slate-dark">
              Pup Friendly Lawn
            </h3>
            <p className="text-xs text-farmhouse-slate/80 leading-relaxed">
              Well-behaved leashed dogs are always welcome on our lawn! Ask our team at the window for a complimentary <strong>Kelly&apos;s Pup Cup</strong> with whipped cream and a dog biscuit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
