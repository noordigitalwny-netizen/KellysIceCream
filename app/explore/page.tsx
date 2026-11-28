"use client";

import Link from "next/link";
import {
  Waves,
  Mountain,
  Car,
  Landmark,
  ExternalLink,
  ArrowRight,
  ShieldAlert,
  Info,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { conversion } from "@/lib/analytics";

const ITINERARIES = [
  {
    id: "river",
    title: "River Day + Cool-Down",
    target: "Paddlers, kayakers, anglers & river-tubing families",
    duration: "Half-day to Full-day (Spring through Fall)",
    highlight: "Middle Delaware National Scenic River",
    summary:
      "Spend the afternoon exploring the gentle currents, gravel islands, and riverside fishing spots of the Delaware River. Wrap up with fresh burgers and a cool double-scoop cone at Kelly's.",
    kellysStop: "The post-river meal and ice cream stop located right on Route 611 between Portland and Martins Creek.",
    safetyNotes: "Always wear a US Coast Guard approved life vest. Check Delaware River flow rates and USGS water gauges before launching. River levels rise rapidly after heavy rainfall.",
    officialLink: "https://www.nps.gov/dewa/planyourvisit/river-trips.htm",
    linkText: "National Park Service Live River Conditions & Access",
    icon: Waves,
    accentColor: "text-farmhouse-river",
    bgColor: "bg-farmhouse-river/10",
  },
  {
    id: "trail",
    title: "Trail Day + Reward Scoop",
    target: "Hikers, Appalachian Trail day-hikers & trail runners",
    duration: "2 to 5 hours (Year-Round)",
    highlight: "Mount Minsi & Delaware Water Gap Overlooks",
    summary:
      "Climb to panoramic vistas overlooking Mt. Tammany, Arrow Island, and the river gap. When your trek is complete, reward your hiking crew with a cold sundae or thick hand-spun milkshake.",
    kellysStop: "The celebratory end-of-hike treat just 10 minutes south of the Delaware Water Gap visitor access.",
    safetyNotes: "Sturdy hiking footwear is essential on rocky Appalachian Trail sections. Carry at least 2 liters of water per person. Stay on marked trails and check sunset times.",
    officialLink: "https://www.nps.gov/dewa/planyourvisit/hiking.htm",
    linkText: "NPS Delaware Water Gap Trail Conditions & Advisories",
    icon: Mountain,
    accentColor: "text-farmhouse-wood-dark",
    bgColor: "bg-farmhouse-wood/20",
  },
  {
    id: "drive",
    title: "Route 611 Scenic Byway Drive",
    target: "Sunday drivers, autumn foliage peepers & motorcycle tours",
    duration: "2 to 4 hours scenic loop",
    highlight: "Delaware River Valley Scenic Byway",
    summary:
      "Cruise Pennsylvania Route 611 as it winds between limestone cliffs, river bends, and countryside farms. Stop by local farm stands and take in historic stone farmhouses.",
    kellysStop: "The beloved roadside landmark stop with ample pull-in parking for cars, bikes, and trailers.",
    safetyNotes: "Route 611 is a designated scenic corridor with winding curves and active deer crossings, especially near dawn and dusk. Obey posted advisory speeds.",
    officialLink: "https://www.discoverlehighvalley.com/",
    linkText: "Discover Lehigh Valley Scenic Route Guide",
    icon: Car,
    accentColor: "text-farmhouse-rust",
    bgColor: "bg-farmhouse-rust/10",
  },
  {
    id: "slate",
    title: "Slate Belt History & Local Flavor",
    target: "Heritage enthusiasts, antique hunters & day-trippers",
    duration: "Half-day cultural tour",
    highlight: "Bangor, Portland & Lower Mount Bethel Heritage",
    summary:
      "Explore the historic slate quarries, preserved 19th-century downtowns, and countryside markets of the Slate Belt corridor that built roofs and blackboards for the nation.",
    kellysStop: "An authentic, locally owned gathering spot beloved by generations of Slate Belt families since 1990.",
    safetyNotes: "Observe historic site hours and private property boundaries around water-filled quarry holes. Slate terrain can be sharp and slippery when wet.",
    officialLink: "https://www.slatebeltchamber.org/",
    linkText: "Slate Belt Chamber of Commerce Directory",
    icon: Landmark,
    accentColor: "text-farmhouse-slate-dark",
    bgColor: "bg-farmhouse-slate/10",
  },
];

export default function ExplorePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header */}
      <div className="border-b border-farmhouse-cream-border pb-8">
        <span className="text-xs font-bold tracking-widest uppercase text-farmhouse-wood-warm block mb-1">
          Make a Day of It
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-farmhouse-slate-dark tracking-tight">
          Explore the River &amp; Slate Belt
        </h1>
        <p className="text-sm sm:text-base text-farmhouse-slate/80 mt-1 max-w-2xl leading-relaxed">
          Kelly&apos;s sits at the crossroads of the Delaware River recreation corridor, the Appalachian Trail, and historic Pennsylvania slate towns. Pair your outdoor excursion with an authentic meal or treat stop.
        </p>
      </div>

      {/* Official Park Service & Safety Editorial Disclaimer */}
      <div className="p-6 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-3">
        <div className="flex items-center gap-2 text-farmhouse-slate-dark font-serif text-lg font-bold">
          <ShieldAlert className="w-5 h-5 text-farmhouse-rust" />
          <span>Trip Planning &amp; Official Outdoor Safety Disclaimer</span>
        </div>
        <p className="text-xs text-farmhouse-slate/85 leading-relaxed">
          Kelly&apos;s Ice Cream is an independent roadside restaurant and parlor. We provide these itineraries as hospitality recommendations for our guests. <strong>We do not operate river rentals, guide hikes, or maintain park trails.</strong> River water levels, weather conditions, rapids difficulty, and trail closures change daily. Always verify current conditions with the official National Park Service and local emergency authorities before beginning outdoor recreation.
        </p>
        <div className="pt-1 flex flex-wrap gap-4 text-xs font-semibold">
          <a
            href="https://www.nps.gov/dewa/planyourvisit/conditions.htm"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => conversion.itineraryClick("safety_disclaimer", "nps_conditions")}
            className="text-farmhouse-river hover:underline inline-flex items-center gap-1"
          >
            <span>National Park Service Live Alerts &amp; Closures</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://waterdata.usgs.gov/pa/nwis/current/?type=flow"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => conversion.itineraryClick("safety_disclaimer", "usgs_gauges")}
            className="text-farmhouse-river hover:underline inline-flex items-center gap-1"
          >
            <span>USGS Delaware River Flow Gauges</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Itinerary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {ITINERARIES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              id={item.id}
              className="bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border border-farmhouse-cream-border flex flex-col justify-between space-y-6 shadow-sm hover:border-farmhouse-river/40 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl ${item.bgColor} ${item.accentColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
                      {item.title}
                    </h2>
                    <span className="text-xs font-semibold text-farmhouse-wood-warm block mt-0.5">
                      {item.highlight}
                    </span>
                  </div>
                </div>

                {/* Target & Duration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-farmhouse-slate/80 bg-white/80 p-3 rounded-xl border border-farmhouse-cream-border">
                  <div>
                    <strong className="block text-farmhouse-slate-dark">Target Fit:</strong>
                    <span>{item.target}</span>
                  </div>
                  <div>
                    <strong className="block text-farmhouse-slate-dark">Typical Time:</strong>
                    <span>{item.duration}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-farmhouse-slate/85 leading-relaxed">
                  {item.summary}
                </p>

                {/* Where Kelly's Fits */}
                <div className="p-3.5 bg-farmhouse-river/10 rounded-xl border border-farmhouse-river/20 text-xs text-farmhouse-slate space-y-0.5">
                  <strong className="text-farmhouse-river-dark block">
                    Where Kelly&apos;s Fits:
                  </strong>
                  <span>{item.kellysStop}</span>
                </div>

                {/* Safety & Gear Note */}
                <div className="p-3 bg-farmhouse-slate/5 rounded-xl border border-farmhouse-slate/15 text-[11px] text-farmhouse-slate/80 space-y-0.5">
                  <strong className="text-farmhouse-slate-dark block">
                    Safety &amp; Preparation:
                  </strong>
                  <span>{item.safetyNotes}</span>
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 border-t border-farmhouse-cream-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <a
                  href={item.officialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => conversion.itineraryClick(item.id, item.officialLink)}
                  className="inline-flex items-center gap-1.5 font-semibold text-farmhouse-slate hover:text-farmhouse-river transition-colors"
                >
                  <span>{item.linkText}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <Link
                  href="/visit"
                  className="font-bold text-farmhouse-river hover:underline flex items-center gap-1"
                >
                  <span>Directions &amp; Hours</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
