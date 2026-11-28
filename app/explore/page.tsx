"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Waves,
  Mountain,
  Car,
  Landmark,
  ExternalLink,
  ArrowRight,
  ShieldAlert,
  Clock,
  MapPin,
  CheckCircle2,
  Navigation,
  Compass,
  UtensilsCrossed,
  Sparkles,
  Users,
  Filter,
  Phone,
} from "lucide-react";
import { conversion } from "@/lib/analytics";
import { BUSINESS_INFO } from "@/lib/business-info";

type ActivityCategory = "all" | "river" | "trail" | "scenic" | "heritage";

interface Itinerary {
  id: string;
  category: ActivityCategory;
  categoryLabel: string;
  title: string;
  target: string;
  duration: string;
  distanceFromKellys: string;
  highlight: string;
  summary: string;
  routeHighlights: string[];
  suggestedSchedule: {
    time: string;
    step: string;
  }[];
  kellysStop: string;
  recommendedOrder: string;
  parkingAndGearNote: string;
  safetyNotes: string;
  officialLink: string;
  linkText: string;
  secondaryLink?: {
    url: string;
    text: string;
  };
  icon: any;
  accentColor: string;
  bgColor: string;
  borderColor: string;
}

const ITINERARIES: Itinerary[] = [
  {
    id: "river",
    category: "river",
    categoryLabel: "Paddlers & Anglers",
    title: "River Day + Cool-Down",
    target: "Paddlers, kayakers, canoeists, anglers & river-tubing families",
    duration: "Half-day to Full-day (Spring through Fall)",
    distanceFromKellys: "5 to 8 minutes south along PA-611",
    highlight: "Middle Delaware National Scenic River",
    summary:
      "Spend a refreshing day exploring gentle currents, gravel islands, and premier shad and smallmouth bass fishing holes along the Delaware River. When your takeout is complete, pull off Route 611 at Kelly's for sizzling hot grill favorites and ice-cold homemade double-scoop cones.",
    routeHighlights: [
      "Public boat launches at Portland and Martins Creek access points",
      "Gravel island swim breaks & shoreline picnic spots",
      "Gentle Class I recreational float suitable for families with life vests",
      "Scenic limestone bluffs and bald eagle sightings along the corridor",
    ],
    suggestedSchedule: [
      { time: "10:00 AM", step: "Launch canoes/kayaks or start fishing on the Middle Delaware" },
      { time: "12:30 PM", step: "Stop at a river gravel bar for swimming & hydration break" },
      { time: "2:30 PM", step: "Take out boats, secure gear on trailers or roof racks" },
      { time: "3:00 PM", step: "Arrive at Kelly's for cheeseburgers, crinkle fries & signature sundaes" },
    ],
    kellysStop:
      "The premier roadside meal and treat stop on Route 611 between Portland and Martins Creek, featuring expansive pull-in parking designed for vehicles with trailers and roof racks.",
    recommendedOrder:
      "Bacon Double Cheeseburger with crispy fries, followed by a waffle cone of Black Raspberry or Mint Chocolate Chip.",
    parkingAndGearNote:
      "Wide pull-in parking lot easily accommodates SUVs with roof-mounted kayaks, boat trailers, and wet gear.",
    safetyNotes:
      "Always wear a US Coast Guard approved life vest. Check Delaware River flow rates and USGS water gauges before launching. River levels rise rapidly following mountain rainfall.",
    officialLink: "https://www.nps.gov/dewa/planyourvisit/river-trips.htm",
    linkText: "National Park Service Live River Conditions & Access",
    secondaryLink: {
      url: "https://waterdata.usgs.gov/pa/nwis/current/?type=flow",
      text: "USGS Delaware River Flow Gauges",
    },
    icon: Waves,
    accentColor: "text-farmhouse-river",
    bgColor: "bg-farmhouse-river/10",
    borderColor: "border-farmhouse-river/30",
  },
  {
    id: "trail",
    category: "trail",
    categoryLabel: "Hikers & Trail",
    title: "Trail Day + Reward Scoop",
    target: "Hikers, Appalachian Trail day-hikers, overlook seekers & trail runners",
    duration: "2 to 5 hours (Year-Round)",
    distanceFromKellys: "10 minutes south of Delaware Water Gap visitor access",
    highlight: "Mount Minsi & Delaware Water Gap Overlooks",
    summary:
      "Ascend rocky forested trails to panoramic ridge overlooks showcasing Mt. Tammany, the deep Delaware Water Gap cut, and Arrow Island. Wrap up your mountain exertion with a cold, creamy reward at Kelly's outdoor picnic tables.",
    routeHighlights: [
      "Mount Minsi Appalachian Trail overlook loop (~5 miles moderate/strenuous)",
      "Sweeping views across the Gap into New Jersey and the Kittatinny Ridge",
      "Lake Lenape shoreline trail and mountain laurel spring blooms",
      "Year-round trailhead access just off PA-611 / I-80 corridor",
    ],
    suggestedSchedule: [
      { time: "8:30 AM", step: "Park at Mount Minsi trailhead & begin ridge ascent" },
      { time: "10:45 AM", step: "Reach panoramic summit overlooks overlooking Mt. Tammany" },
      { time: "12:30 PM", step: "Descend back to Lake Lenape and stretch trail muscles" },
      { time: "1:00 PM", step: "Head 10 minutes south on Route 611 for a celebratory sundae feast" },
    ],
    kellysStop:
      "The post-hike tradition just 10 minutes south of the trailheads. Dusty boots are always welcome on our lawn!",
    recommendedOrder:
      "Triple-Scoop Banana Split or thick hand-spun Chocolate Malt Milkshake to replenish trail energy.",
    parkingAndGearNote:
      "Outdoor picnic benches on the grassy lawn make it easy to air out hiking boots and relax in the shade.",
    safetyNotes:
      "Sturdy hiking boots with ankle support are essential on rocky Appalachian Trail sections. Carry at least 2 liters of water per person. Stay strictly on marked trails and check sunset times.",
    officialLink: "https://www.nps.gov/dewa/planyourvisit/hiking.htm",
    linkText: "NPS Delaware Water Gap Trail Conditions & Advisories",
    icon: Mountain,
    accentColor: "text-farmhouse-wood-dark",
    bgColor: "bg-farmhouse-wood/20",
    borderColor: "border-farmhouse-wood/40",
  },
  {
    id: "scenic",
    category: "scenic",
    categoryLabel: "Scenic Cruisers",
    title: "Scenic Route 611 Byway Drive",
    target: "Sunday drivers, autumn foliage peepers, road-trippers & motorcycle tours",
    duration: "2 to 4 hours scenic loop",
    distanceFromKellys: "Kelly's is the landmark midpoint on PA-611",
    highlight: "Delaware River Valley Scenic Byway",
    summary:
      "Cruise scenic Pennsylvania Route 611 as it winds between limestone cliffs, dramatic river curves, and historic countryside farms. Stop by local farm stands and take in historic stone architecture before pulling into Kelly's for lunch and dessert.",
    routeHighlights: [
      "Delaware River Valley Scenic Byway with dramatic limestone cliff views",
      "Spectacular autumn foliage canopy (late September through October)",
      "Charming roadside produce farm stands and countryside vistas",
      "Smooth winding tarmac beloved by classic cars and touring motorcycles",
    ],
    suggestedSchedule: [
      { time: "11:00 AM", step: "Begin drive cruising north from Easton along Route 611" },
      { time: "12:15 PM", step: "Pause at river overlooks for photos and scenic panoramas" },
      { time: "1:00 PM", step: "Arrive at Kelly's in Mount Bethel for fresh grill lunch & cones" },
      { time: "2:30 PM", step: "Continue scenic loop through Portland and the Delaware Gap" },
    ],
    kellysStop:
      "The quintessential American roadside stop on South Delaware Drive, complete with easy pull-in parking for classic cars, cruisers, and tour groups.",
    recommendedOrder:
      "Freshly grilled cheeseburger, golden crinkle-cut fries, and a homemade waffle cone dipped in Butter Pecan or Peanut Butter Swirl.",
    parkingAndGearNote:
      "Spacious pull-in layout with wide maneuvering space for motorcycles, classic vehicles, and family vans.",
    safetyNotes:
      "Route 611 features winding river curves and active wildlife crossings, particularly near dawn and dusk. Obey posted advisory speeds and watch for cyclists.",
    officialLink: "https://www.discoverlehighvalley.com/",
    linkText: "Discover Lehigh Valley Scenic Route Guide",
    icon: Car,
    accentColor: "text-farmhouse-rust",
    bgColor: "bg-farmhouse-rust/10",
    borderColor: "border-farmhouse-rust/30",
  },
  {
    id: "heritage",
    category: "heritage",
    categoryLabel: "Slate Belt Heritage",
    title: "Slate Belt History & Local Flavor",
    target: "Heritage enthusiasts, antique hunters, architectural buffs & day-trippers",
    duration: "Half-day cultural tour",
    distanceFromKellys: "Centrally located right in Upper Mount Bethel Township",
    highlight: "Bangor, Portland & Lower Mount Bethel Heritage",
    summary:
      "Explore the historic quarry towns, preserved 19th-century downtowns, and countryside markets of Pennsylvania's historic Slate Belt — the region that once quarried roofs and school blackboards for the entire nation.",
    routeHighlights: [
      "Historic downtown Bangor architecture and heritage slate churches",
      "Portland pedestrian footbridge across the Delaware River",
      "Slate Belt Heritage Center exhibits and regional artifacts",
      "Antique centers, roadside country stores, and pastoral stone farmsteads",
    ],
    suggestedSchedule: [
      { time: "10:00 AM", step: "Stroll historic downtown Bangor & visit antique shops" },
      { time: "12:00 PM", step: "Walk the historic Portland pedestrian bridge overlooking the river" },
      { time: "1:15 PM", step: "Gather at Kelly's in Mount Bethel for local tradition scoops & lunch" },
      { time: "2:45 PM", step: "Pick up hand-packed ice cream pints for the ride home" },
    ],
    kellysStop:
      "A proud, authentic community staple serving generations of Slate Belt families, neighbors, and visiting day-trippers since 1990.",
    recommendedOrder:
      "Nathan's All-Beef Hot Dog with sauerkraut, onion rings, and a signature warm Hot Fudge Brownie Sundae.",
    parkingAndGearNote:
      "Relaxed family-friendly atmosphere with shade trees, grassy lawn, and plenty of picnic tables.",
    safetyNotes:
      "Observe historic site hours and private property boundaries around water-filled quarry holes. Slate surfaces can be sharp and slippery when damp.",
    officialLink: "https://www.slatebeltchamber.org/",
    linkText: "Slate Belt Chamber of Commerce Directory",
    icon: Landmark,
    accentColor: "text-farmhouse-slate-dark",
    bgColor: "bg-farmhouse-slate/10",
    borderColor: "border-farmhouse-slate/30",
  },
];

const FILTER_OPTIONS: { id: ActivityCategory; label: string; icon: any }[] = [
  { id: "all", label: "All Itineraries", icon: Compass },
  { id: "river", label: "Paddlers & Anglers", icon: Waves },
  { id: "trail", label: "Hikers & Overlooks", icon: Mountain },
  { id: "scenic", label: "Scenic Drive", icon: Car },
  { id: "heritage", label: "Slate Belt History", icon: Landmark },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>("all");
  const [selectedGroup, setSelectedGroup] = useState<"family" | "couple" | "hikers" | "paddlers">("family");

  const filteredItineraries =
    activeCategory === "all"
      ? ITINERARIES
      : ITINERARIES.filter((item) => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* =========================================================================
          1. HEADER & BRAND CONTEXT
         ========================================================================= */}
      <div className="border-b border-farmhouse-cream-border pb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-farmhouse-wood-warm bg-farmhouse-wood/10 px-3 py-1 rounded-full border border-farmhouse-wood/20">
              <Compass className="w-3.5 h-3.5" />
              <span>Route 611 Regional Guide</span>
            </span>
            <span className="text-xs text-farmhouse-slate/70">
              Mount Bethel, PA • Delaware River Corridor
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-farmhouse-slate-dark tracking-tight leading-tight">
            Explore the Delaware River, Gap Trails &amp; the Slate Belt
          </h1>

          <p className="text-sm sm:text-base text-farmhouse-slate/80 leading-relaxed font-normal">
            Kelly&apos;s sits at the geographic crossroads of the Middle Delaware National Scenic River, the Delaware Water Gap Appalachian Trail ridge, and Pennsylvania&apos;s historic slate towns. Whether you&apos;re spending the day on the water, descending mountain overlooks, or taking a scenic country drive, make Kelly&apos;s your satisfying meal and homemade ice cream destination.
          </p>
        </div>

        {/* Quick Parlor Action Box */}
        <div className="bg-farmhouse-cream-paper p-5 rounded-2xl border border-farmhouse-cream-border shadow-sm flex-shrink-0 lg:max-w-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-farmhouse-cream-border bg-white flex-shrink-0 shadow-sm">
              <Image
                src="/kellys-logo-circle.png"
                alt="Kelly's Ice Cream Logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-xs font-bold text-farmhouse-slate-dark block">Kelly&apos;s Ice Cream</span>
              <span className="text-[11px] text-farmhouse-river font-semibold">Route 611 • Mount Bethel, PA</span>
            </div>
          </div>
          <p className="text-[11px] text-farmhouse-slate/75 leading-relaxed">
            Ample pull-in parking for cars, trailers, and kayak racks with shaded picnic tables on the lawn.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs pt-1">
            <Link
              href="/menu"
              className="py-2 px-3 rounded-xl bg-farmhouse-river text-farmhouse-cream text-center font-semibold hover:bg-farmhouse-river-hover transition-colors"
            >
              View Menu
            </Link>
            <Link
              href="/visit"
              className="py-2 px-3 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark text-center font-semibold hover:bg-farmhouse-cream transition-colors"
            >
              Hours &amp; Map
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. OFFICIAL SAFETY & TRIP PLANNING DISCLAIMER
         ========================================================================= */}
      <div className="p-6 bg-farmhouse-cream-paper rounded-3xl border border-farmhouse-cream-border space-y-4 shadow-sm">
        <div className="flex items-center gap-2.5 text-farmhouse-slate-dark font-serif text-lg font-bold">
          <div className="p-2 rounded-xl bg-farmhouse-rust/10 text-farmhouse-rust">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <span>Trip Planning &amp; National Park Service Safety Guidelines</span>
        </div>
        <p className="text-xs sm:text-sm text-farmhouse-slate/85 leading-relaxed">
          Kelly&apos;s Ice Cream is an independent roadside restaurant and parlor established in 1990. We share these itineraries as hospitality recommendations for our guests and visiting travelers. <strong>Kelly&apos;s does not operate watercraft rentals, guided hikes, or park maintenance.</strong> River flow rates, weather conditions, rapids difficulty, and trail closures fluctuate daily. Always verify current conditions with official National Park Service and local emergency authorities prior to undertaking outdoor recreation.
        </p>

        <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
          <a
            href="https://www.nps.gov/dewa/planyourvisit/conditions.htm"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => conversion.itineraryClick("safety_disclaimer", "nps_conditions")}
            className="text-farmhouse-river hover:underline inline-flex items-center gap-1.5 p-2 rounded-xl bg-white border border-farmhouse-cream-border shadow-sm"
          >
            <span>NPS Live Alerts &amp; Trail Closures</span>
            <ExternalLink className="w-3.5 h-3.5 text-farmhouse-river" />
          </a>
          <a
            href="https://waterdata.usgs.gov/pa/nwis/current/?type=flow"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => conversion.itineraryClick("safety_disclaimer", "usgs_gauges")}
            className="text-farmhouse-river hover:underline inline-flex items-center gap-1.5 p-2 rounded-xl bg-white border border-farmhouse-cream-border shadow-sm"
          >
            <span>USGS Delaware River Flow Gauges</span>
            <ExternalLink className="w-3.5 h-3.5 text-farmhouse-river" />
          </a>
          <a
            href="https://www.nps.gov/dewa/index.htm"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => conversion.itineraryClick("safety_disclaimer", "nps_home")}
            className="text-farmhouse-wood-dark hover:underline inline-flex items-center gap-1.5 p-2 rounded-xl bg-white border border-farmhouse-cream-border shadow-sm"
          >
            <span>Delaware Water Gap National Recreation Area</span>
            <ExternalLink className="w-3.5 h-3.5 text-farmhouse-wood-warm" />
          </a>
        </div>
      </div>

      {/* =========================================================================
          3. INTERACTIVE CATEGORY FILTER TABS
         ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-farmhouse-wood-warm" />
            <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark">
              Filter Itineraries by Activity:
            </span>
          </div>
          <span className="text-xs text-farmhouse-slate/60">
            Showing {filteredItineraries.length} of {ITINERARIES.length} regional guides
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {FILTER_OPTIONS.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveCategory(filter.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-farmhouse-river text-farmhouse-cream shadow-md scale-[1.02]"
                    : "bg-farmhouse-cream-paper hover:bg-white text-farmhouse-slate border border-farmhouse-cream-border"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-farmhouse-wood-light" : "text-farmhouse-wood-warm"}`} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          4. COMPREHENSIVE ITINERARY CARDS (GRID VIEW)
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredItineraries.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              id={item.id}
              className={`bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border ${item.borderColor} flex flex-col justify-between space-y-6 shadow-sm hover:shadow-card transition-all`}
            >
              {/* Header Badge & Title */}
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl ${item.bgColor} ${item.accentColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-farmhouse-wood-warm block">
                        {item.categoryLabel}
                      </span>
                      <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-farmhouse-cream-border text-farmhouse-river flex-shrink-0">
                    {item.distanceFromKellys}
                  </span>
                </div>

                {/* Target & Duration Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-farmhouse-slate/85 bg-white p-3.5 rounded-xl border border-farmhouse-cream-border">
                  <div>
                    <strong className="block text-farmhouse-slate-dark">Recommended For:</strong>
                    <span>{item.target}</span>
                  </div>
                  <div>
                    <strong className="block text-farmhouse-slate-dark">Estimated Timing:</strong>
                    <span>{item.duration}</span>
                  </div>
                </div>

                {/* Narrative Summary */}
                <p className="text-xs sm:text-sm text-farmhouse-slate/85 leading-relaxed">
                  {item.summary}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark block">
                    Regional Highlights:
                  </span>
                  <ul className="space-y-1.5 text-xs text-farmhouse-slate/80">
                    {item.routeHighlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-farmhouse-river flex-shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggested Day Timeline */}
                <div className="bg-farmhouse-cream/60 p-4 rounded-2xl border border-farmhouse-cream-border space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-farmhouse-slate-dark flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-farmhouse-wood-warm" />
                    <span>Suggested Day Schedule:</span>
                  </span>
                  <div className="space-y-2 text-xs">
                    {item.suggestedSchedule.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2.5">
                        <span className="font-bold text-farmhouse-slate-dark min-w-[70px] text-[11px] bg-white px-2 py-0.5 rounded border border-farmhouse-cream-border text-center">
                          {step.time}
                        </span>
                        <span className="text-farmhouse-slate/85 leading-snug">{step.step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Where Kelly's Fits & Recommended Order */}
                <div className="p-4 bg-farmhouse-river/10 rounded-2xl border border-farmhouse-river/20 text-xs space-y-2">
                  <div>
                    <strong className="text-farmhouse-river-dark block font-bold mb-0.5">
                      Where Kelly&apos;s Fits into Your Route:
                    </strong>
                    <span className="text-farmhouse-slate/85">{item.kellysStop}</span>
                  </div>
                  <div className="pt-2 border-t border-farmhouse-river/15">
                    <strong className="text-farmhouse-wood-warm block font-bold mb-0.5">
                      Chef / Parlor Order Recommendation:
                    </strong>
                    <span className="text-farmhouse-slate-dark font-medium">{item.recommendedOrder}</span>
                  </div>
                  <div className="pt-1 text-[11px] text-farmhouse-slate/75 italic">
                    Parking: {item.parkingAndGearNote}
                  </div>
                </div>

                {/* Safety & Gear */}
                <div className="p-3 bg-farmhouse-slate/5 rounded-xl border border-farmhouse-slate/15 text-[11px] text-farmhouse-slate/80 space-y-1">
                  <strong className="text-farmhouse-slate-dark block">Safety &amp; Preparation:</strong>
                  <span>{item.safetyNotes}</span>
                </div>
              </div>

              {/* Action Links Bar */}
              <div className="pt-4 border-t border-farmhouse-cream-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={item.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => conversion.itineraryClick(item.id, item.officialLink)}
                    className="inline-flex items-center gap-1.5 font-bold text-farmhouse-slate hover:text-farmhouse-river transition-colors"
                  >
                    <span>{item.linkText}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-farmhouse-river" />
                  </a>

                  {item.secondaryLink && (
                    <a
                      href={item.secondaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => conversion.itineraryClick(item.id, item.secondaryLink!.url)}
                      className="inline-flex items-center gap-1 font-semibold text-farmhouse-slate/75 hover:text-farmhouse-river transition-colors"
                    >
                      <span>{item.secondaryLink.text}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-farmhouse-river text-farmhouse-cream font-bold hover:bg-farmhouse-river-hover transition-colors shadow-sm"
                  >
                    <UtensilsCrossed className="w-3.5 h-3.5 text-farmhouse-wood-light" />
                    <span>View Menu</span>
                  </Link>

                  <a
                    href={BUSINESS_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-semibold hover:bg-farmhouse-cream transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-farmhouse-wood-warm" />
                    <span>Route 611 GPS</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          5. INTERACTIVE AFTERNOON PLANNER WIDGET
         ========================================================================= */}
      <div className="bg-farmhouse-slate-dark text-farmhouse-cream rounded-3xl p-8 sm:p-10 shadow-lifted space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-farmhouse-wood-light">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Afternoon Assistant</span>
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-farmhouse-cream">
            Planning your day? Select your group style:
          </h2>
          <p className="text-xs sm:text-sm text-farmhouse-cream-paper/80">
            Tell us who you&apos;re bringing along and we&apos;ll tailor the ideal itinerary and parlor pairing.
          </p>
        </div>

        {/* Group Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: "family", label: "Family with Kids", desc: "Picnic benches & pup cups" },
            { id: "hikers", label: "Trail Hikers", desc: "Big calorie sundaes" },
            { id: "paddlers", label: "River Boaters", desc: "Trailer parking & hot food" },
            { id: "couple", label: "Scenic Couple", desc: "Byway drive & specialty scoops" },
          ].map((grp) => (
            <button
              key={grp.id}
              onClick={() => setSelectedGroup(grp.id as any)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                selectedGroup === grp.id
                  ? "bg-farmhouse-river border-farmhouse-wood-light text-farmhouse-cream shadow-md scale-[1.02]"
                  : "bg-farmhouse-slate/60 border-farmhouse-slate/80 text-farmhouse-cream-paper hover:bg-farmhouse-slate"
              }`}
            >
              <span className="font-bold text-sm block">{grp.label}</span>
              <span className="text-[11px] text-farmhouse-cream-paper/70 block mt-0.5">{grp.desc}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Recommendation Box */}
        <div className="p-5 rounded-2xl bg-farmhouse-slate/50 border border-farmhouse-slate/70 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div>
            <strong className="text-farmhouse-wood-light uppercase text-[10px] tracking-wider block mb-1">
              Recommended Itinerary
            </strong>
            <p className="font-serif text-base font-bold text-farmhouse-cream">
              {selectedGroup === "family" && "River Day + Grassy Lawn Picnic"}
              {selectedGroup === "hikers" && "Mount Minsi Overlook + Reward Sundae"}
              {selectedGroup === "paddlers" && "Middle Delaware Scenic Float + Grill Burgers"}
              {selectedGroup === "couple" && "Route 611 Foliage Drive + Waffle Cones"}
            </p>
          </div>
          <div>
            <strong className="text-farmhouse-wood-light uppercase text-[10px] tracking-wider block mb-1">
              What to Order at the Window
            </strong>
            <p className="text-farmhouse-cream-paper/90">
              {selectedGroup === "family" && "Kids' scoops with rainbow sprinkles, bacon cheeseburgers & a Pup Cup for the family dog."}
              {selectedGroup === "hikers" && "Hot fudge brownie sundae or thick chocolate shake with extra whipped cream."}
              {selectedGroup === "paddlers" && "Double bacon cheeseburgers, crispy onion rings, and a double scoop of Black Raspberry."}
              {selectedGroup === "couple" && "Warm waffle cones dipped in Butter Pecan and Peanut Butter Swirl on the shaded porch."}
            </p>
          </div>
          <div>
            <strong className="text-farmhouse-wood-light uppercase text-[10px] tracking-wider block mb-1">
              Arrival &amp; Parking Tip
            </strong>
            <p className="text-farmhouse-cream-paper/90">
              Pull right into our South Delaware Drive lot. Step-free window ordering and shaded outdoor picnic seating are ready for your crew.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          6. BOTTOM CALL-TO-ACTION STRIP
         ========================================================================= */}
      <div className="bg-farmhouse-cream-paper rounded-3xl border border-farmhouse-cream-border p-8 text-center space-y-4 shadow-sm">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-farmhouse-slate-dark">
          Ready to Make Kelly&apos;s Part of Your Route?
        </h3>
        <p className="text-xs sm:text-sm text-farmhouse-slate/75 max-w-xl mx-auto">
          We&apos;re open seasonally on South Delaware Drive (Route 611) in Mount Bethel, PA. Check our live hours and launch your GPS directions now.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/visit"
            className="px-6 py-3.5 rounded-2xl bg-farmhouse-river text-farmhouse-cream font-bold text-sm hover:bg-farmhouse-river-hover transition-colors shadow-sm inline-flex items-center gap-2"
          >
            <Clock className="w-4 h-4 text-farmhouse-wood-light" />
            <span>Check Seasonal Hours &amp; Directions</span>
          </Link>

          <Link
            href="/menu"
            className="px-6 py-3.5 rounded-2xl bg-white border border-farmhouse-cream-border text-farmhouse-slate-dark font-bold text-sm hover:bg-farmhouse-cream transition-colors inline-flex items-center gap-2"
          >
            <UtensilsCrossed className="w-4 h-4 text-farmhouse-wood-warm" />
            <span>Browse Full Food &amp; Ice Cream Menu</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
