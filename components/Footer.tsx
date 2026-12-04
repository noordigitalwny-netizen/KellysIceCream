"use client";

import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO, SEASONAL_HOURS_DATA } from "@/lib/business-info";
import StatusBadge from "./StatusBadge";
import {
  MapPin,
  Phone,
  Clock,
  Compass,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { conversion } from "@/lib/analytics";

export default function Footer() {
  return (
    <footer className="bg-farmhouse-slate-dark text-farmhouse-cream-light border-t border-farmhouse-slate/40 pb-24 md:pb-12 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-farmhouse-slate/30">
          {/* Col 1: Brand & Badge Logo (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-farmhouse-wood/40 bg-white flex-shrink-0 shadow-md">
                <Image
                  src="/kellys-logo.png"
                  alt="Kelly's Ice Cream Logo Badge - Est. 1990"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-farmhouse-cream block leading-tight">
                  Kelly&apos;s
                </span>
                <p className="text-[11px] tracking-wider uppercase font-bold text-farmhouse-wood-light">
                  EST. 1990 • MT. BETHEL, PA
                </p>
                <p className="text-xs text-farmhouse-berry font-semibold italic mt-0.5">
                  Serving sundaes and smiles!
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-farmhouse-cream-paper/80 leading-relaxed">
              Homemade here. Worth the stop. Handcrafting over 50 flavors of hard ice cream, rich sundaes, and classic grill favorites for local families and Delaware River adventurers.
            </p>

            {/* Live status badge in footer */}
            <div className="pt-1">
              <StatusBadge showHours={true} />
            </div>

            {/* Socials & Phone */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-farmhouse-slate flex items-center justify-center text-farmhouse-cream hover:bg-farmhouse-river hover:text-white transition-colors"
                aria-label="Kelly's Ice Cream on Facebook"
              >
                <span className="text-xs font-bold">fb</span>
              </a>
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-farmhouse-slate flex items-center justify-center text-farmhouse-cream hover:bg-farmhouse-river hover:text-white transition-colors"
                aria-label="Kelly's Ice Cream on Instagram"
              >
                <span className="text-xs font-bold">ig</span>
              </a>
              <span className="text-xs text-farmhouse-cream-paper/60 pl-1">
                @kellysicecreampa
              </span>
            </div>
          </div>

          {/* Col 2: Seasonal Hours Breakdown (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-farmhouse-cream flex items-center gap-2">
              <Calendar className="w-4 h-4 text-farmhouse-wood-light" />
              <span>Seasonal Hours Schedule</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              {/* Summer Hours */}
              <div className="p-2.5 rounded-xl bg-farmhouse-slate/30 border border-farmhouse-slate/50">
                <span className="font-bold text-farmhouse-wood-light block">
                  Summer Hours (June – August)
                </span>
                <span className="text-farmhouse-cream-paper/90">
                  {SEASONAL_HOURS_DATA.summer.summary}
                </span>
              </div>

              {/* Spring & Fall Hours */}
              <div className="p-2.5 rounded-xl bg-farmhouse-slate/30 border border-farmhouse-slate/50">
                <span className="font-bold text-farmhouse-wood-light block">
                  Spring (Apr &amp; May) &amp; Fall (Sep &amp; Oct)
                </span>
                <span className="text-farmhouse-cream-paper/90 block">
                  Wed – Fri: 4:00 PM – 9:00 PM
                </span>
                <span className="text-farmhouse-cream-paper/90 block">
                  Sat &amp; Sun: 11:00 AM – 9:00 PM
                </span>
                <span className="text-farmhouse-cream-paper/60 block text-[11px]">
                  Monday &amp; Tuesday: Closed
                </span>
              </div>

              {/* Off-Season */}
              <div className="p-2.5 rounded-xl bg-farmhouse-slate/30 border border-farmhouse-slate/50">
                <span className="font-bold text-farmhouse-wood-light block">
                  Off-Season (November – March)
                </span>
                <span className="text-farmhouse-cream-paper/80">
                  Closed for the Season – Reopening in April
                </span>
              </div>
            </div>

            <div className="text-[11px] text-farmhouse-cream-paper/70">
              Kitchen grill closes 30 minutes prior to parlor closing each evening.
            </div>
          </div>

          {/* Col 3: Location & Direct Contact (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-farmhouse-cream flex items-center gap-2">
              <MapPin className="w-4 h-4 text-farmhouse-wood-light" />
              <span>Location &amp; Quick Links</span>
            </h3>
            
            <div className="text-xs sm:text-sm text-farmhouse-cream-paper/85 space-y-1">
              <p className="font-semibold text-farmhouse-cream">
                {BUSINESS_INFO.address.street}
              </p>
              <p>
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.zip}
              </p>
              <p className="text-[11px] text-farmhouse-cream-paper/60 pt-0.5">
                Route 611 corridor between Portland and Martins Creek, minutes south of Delaware Water Gap.
              </p>
            </div>

            <div className="pt-1 space-y-2">
              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => conversion.directionClick("footer_map_link")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-farmhouse-wood-light hover:text-farmhouse-cream transition-colors"
              >
                <span>Get Turn-by-Turn GPS Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="block">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  onClick={() => conversion.phoneClick("footer_phone_link")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-farmhouse-cream hover:text-farmhouse-wood-light transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-farmhouse-wood-light" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="pt-2 border-t border-farmhouse-slate/30">
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-farmhouse-cream-paper/75">
                {BUSINESS_INFO.navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="hover:text-farmhouse-cream transition-colors hover:underline"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Menu verification stamp */}
            <div className="p-3 bg-farmhouse-slate/40 rounded-xl border border-farmhouse-slate/50 text-[11px]">
              <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-farmhouse-wood-warm">
                <Sparkles className="w-3 h-3 text-farmhouse-wood-light" />
                <span>Verified Parlor Information</span>
              </div>
              <p className="text-farmhouse-cream-paper/75 mt-0.5">
                Last reviewed: {BUSINESS_INFO.lastMenuUpdate}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Accessibility Statement, Legal & Credits */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-farmhouse-cream-paper/60">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-center md:text-left">
            <span>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-farmhouse-cream underline underline-offset-2 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/accessibility" className="hover:text-farmhouse-cream underline underline-offset-2 transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-farmhouse-wood-light" />
              <span>Accessibility Statement (WCAG 2.2 AA)</span>
            </Link>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-farmhouse-cream-paper/50">
            <span>Serving sundaes and smiles across Pennsylvania&apos;s Slate Belt &amp; River Country</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
