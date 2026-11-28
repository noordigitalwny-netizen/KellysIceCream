"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/business-info";
import StatusBadge from "./StatusBadge";
import { Menu as MenuIcon, X, MapPin, Phone } from "lucide-react";
import { conversion } from "@/lib/analytics";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F0]/95 backdrop-blur-md border-b border-farmhouse-cream-border/70 transition-all">
      {/* Top micro-utility bar */}
      <div className="hidden sm:block bg-farmhouse-river text-farmhouse-cream-light text-xs font-medium py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-farmhouse-wood-light" />
              <span>Route 611 • Mount Bethel, PA</span>
            </span>
            <span className="text-farmhouse-river-light">•</span>
            <span className="text-farmhouse-cream-paper/85">
              Est. 1990 • 50+ Hard Flavors Made On-Site
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              onClick={() => conversion.phoneClick("header_top_bar")}
              className="hover:text-farmhouse-wood-light transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-farmhouse-wood-light" />
              <span className="font-semibold">{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => conversion.directionClick("header_top_bar")}
              className="underline decoration-farmhouse-wood/60 underline-offset-2 hover:text-farmhouse-wood-light transition-colors"
            >
              Directions (Route 611)
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Brand Identity with Circular Logo */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-farmhouse-river rounded-xl p-1"
            >
              {/* Circular Logo Badge */}
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden shadow-sm border-2 border-farmhouse-sage/40 flex-shrink-0 bg-white group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/kellys-logo.png"
                  alt="Kelly's Ice Cream Logo - Est. 1990 Mount Bethel, PA"
                  fill
                  sizes="(max-width: 640px) 48px, 64px"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Text mark beside logo */}
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-farmhouse-slate-dark group-hover:text-farmhouse-river transition-colors leading-none">
                  Kelly&apos;s
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-wider uppercase font-bold text-farmhouse-slate/75 mt-0.5">
                  Ice Cream • Mt Bethel, PA
                </span>
                <span className="hidden sm:block text-[10px] text-farmhouse-berry font-semibold italic">
                  Serving sundaes and smiles!
                </span>
              </div>
            </Link>

            {/* Desktop Status Badge */}
            <div className="hidden lg:flex items-center ml-2">
              <StatusBadge showHours={true} />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {BUSINESS_INFO.navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-farmhouse-slate hover:text-farmhouse-river hover:bg-farmhouse-cream-paper transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => conversion.directionClick("header_nav_btn")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-farmhouse-river text-farmhouse-cream text-sm font-semibold tracking-wide hover:bg-farmhouse-river-hover active:scale-[0.98] transition-all shadow-sm"
            >
              <MapPin className="w-4 h-4 text-farmhouse-wood-light" />
              <span>Route 611 GPS</span>
            </a>
          </div>

          {/* Mobile Status + Hamburger button */}
          <div className="flex items-center gap-2 md:hidden">
            <StatusBadge compact={true} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 rounded-xl text-farmhouse-slate hover:bg-farmhouse-cream-paper border border-farmhouse-cream-border focus:outline-none focus:ring-2 focus:ring-farmhouse-river"
              aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-farmhouse-cream-border bg-[#FAF7F0] px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {BUSINESS_INFO.navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-medium text-farmhouse-slate hover:text-farmhouse-river hover:bg-farmhouse-cream transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-farmhouse-cream-border/70 space-y-2">
            <div className="px-4 py-2.5 bg-farmhouse-cream-paper rounded-xl border border-farmhouse-cream-border text-xs text-farmhouse-slate space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-farmhouse-river">Current Status:</span>
                <StatusBadge compact={true} />
              </div>
              <p className="text-[11px] text-farmhouse-slate/80">
                {BUSINESS_INFO.address.full} • {BUSINESS_INFO.phone}
              </p>
            </div>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => conversion.directionClick("mobile_drawer_btn")}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-farmhouse-river text-farmhouse-cream text-sm font-semibold shadow-sm"
            >
              <MapPin className="w-4 h-4 text-farmhouse-wood-light" />
              <span>Launch Directions (Route 611)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
