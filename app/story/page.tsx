import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/business-info";
import { Sparkles, Heart, CheckCircle2, ArrowRight, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story | Handcrafted Ice Cream in Mount Bethel, PA",
  description:
    "Learn the story of Kelly's Ice Cream in Mount Bethel, PA. Est. 1990. Serving sundaes and smiles along Route 611 for generations of families and Delaware River visitors.",
};

export default function StoryPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header with Circular Logo Integration */}
      <div className="border-b border-farmhouse-cream-border pb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-farmhouse-wood/40 bg-white flex-shrink-0 shadow-lg">
          <Image
            src="/kellys-logo.png"
            alt="Kelly's Ice Cream Logo - Est. 1990 Mount Bethel PA"
            fill
            sizes="128px"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold tracking-widest uppercase text-farmhouse-wood-warm block">
            EST. 1990 • MOUNT BETHEL, PA
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-farmhouse-slate-dark tracking-tight">
            Homemade here. Worth the stop.
          </h1>
          <p className="text-sm font-semibold text-farmhouse-berry italic">
            Serving sundaes and smiles for over three decades!
          </p>
          <p className="text-sm sm:text-base text-farmhouse-slate/80 pt-1 leading-relaxed">
            From the beginning, Kelly&apos;s was founded on a simple promise: make real ice cream on-site, serve honest hot food with pride, and treat every traveler and local family like a neighbor.
          </p>
        </div>
      </div>

      {/* Main Narrative */}
      <div className="space-y-8 text-farmhouse-slate leading-relaxed text-sm sm:text-base">
        <section className="bg-farmhouse-cream-paper p-6 sm:p-8 rounded-3xl border border-farmhouse-cream-border space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-farmhouse-river font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-farmhouse-wood-light" />
            <span>The Batch-Churned Advantage</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
            Why Making It Here Matters
          </h2>
          <p>
            In a world of factory-churned tubs shipped across state lines, making hard ice cream on-site is a labor of love. It means arriving early in the morning to prepare the batch freezer, selecting real fruits, premium Dutch cocoas, and freshly roasted nuts, and hand-folding in fudges and ripples.
          </p>
          <p>
            When ice cream is crafted on-site in small batches, overrun (air content) is kept low. The result is a richer, denser, creamier scoop that melts slowly on a warm summer afternoon along the Delaware River.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-farmhouse-slate-dark">
            A Landmark on Scenic Route 611
          </h2>
          <p>
            Over the years, Kelly&apos;s has evolved into much more than an ice cream parlor. We are the gathering spot for local Little League teams celebrating victories, the meeting point for grandparents treating their grandkids to a double scoop, and the reward stop for hikers descending Mount Minsi and the Appalachian Trail.
          </p>
          <p>
            Whether you&apos;re stopping by for a flat-top cheeseburger on your lunch break or ordering a custom ice cream cake with our signature chocolate fudge crunch center, we are honored to be part of your family&apos;s traditions.
          </p>
        </section>

        {/* Core Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
          <div className="p-5 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-2">
            <span className="font-serif text-lg font-bold text-farmhouse-river block">50+ Flavors</span>
            <p className="text-xs text-farmhouse-slate/75 leading-relaxed">
              Dedicated small batches ensure both nostalgic classics and seasonal specials are always ready to scoop.
            </p>
          </div>
          <div className="p-5 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-2">
            <span className="font-serif text-lg font-bold text-farmhouse-wood-dark block">Fresh Grill</span>
            <p className="text-xs text-farmhouse-slate/75 leading-relaxed">
              Juicy burgers, Nathan&apos;s hot dogs, crispy tenders, and toasted paninis cooked fresh for lunch and dinner.
            </p>
          </div>
          <div className="p-5 bg-farmhouse-cream-paper rounded-2xl border border-farmhouse-cream-border space-y-2">
            <span className="font-serif text-lg font-bold text-farmhouse-berry block">Warm Community</span>
            <p className="text-xs text-farmhouse-slate/75 leading-relaxed">
              Welcoming local staff, honest hospitality, and shaded outdoor seating for every visitor and pup.
            </p>
          </div>
        </div>

        {/* Contact & Location Strip */}
        <div className="p-6 bg-farmhouse-slate-dark text-farmhouse-cream rounded-3xl border border-farmhouse-slate/60 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-serif text-lg font-bold text-farmhouse-cream">
              Visit Kelly&apos;s on Route 611
            </p>
            <p className="text-xs text-farmhouse-cream-paper/75">
              {BUSINESS_INFO.address.full} • {BUSINESS_INFO.phone}
            </p>
          </div>
          <Link
            href="/visit"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-farmhouse-river text-farmhouse-cream font-semibold text-xs sm:text-sm hover:bg-farmhouse-river-hover transition-colors shadow-sm flex-shrink-0"
          >
            <span>Plan Your Stop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
