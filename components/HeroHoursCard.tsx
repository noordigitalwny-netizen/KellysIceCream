"use client";

import { useEffect, useState } from "react";
import { getLiveStoreStatus, LiveStatusResult } from "@/lib/hours-config";

export default function HeroHoursCard() {
  const [status, setStatus] = useState<LiveStatusResult | null>(null);

  useEffect(() => {
    setStatus(getLiveStoreStatus());
  }, []);

  if (!status) {
    return (
      <div className="p-2.5 bg-white/80 rounded-xl border border-farmhouse-cream-border">
        <span className="text-farmhouse-slate/60 block text-[10px] uppercase font-bold tracking-wider">
          Parlor Status
        </span>
        <span className="font-bold text-farmhouse-slate-dark text-xs sm:text-sm">
          Loading hours...
        </span>
      </div>
    );
  }

  return (
    <div className="p-2.5 bg-white/80 rounded-xl border border-farmhouse-cream-border">
      <span className="text-farmhouse-slate/60 block text-[10px] uppercase font-bold tracking-wider">
        {status.isOffSeason ? "Season Status" : "Today's Hours"}
      </span>
      <span className="font-bold text-farmhouse-slate-dark text-xs sm:text-sm block truncate">
        {status.isOffSeason ? "Closed for the Season" : status.todayHours}
      </span>
      <span className="text-[10px] text-farmhouse-river font-semibold block truncate">
        {status.isOffSeason ? "Reopening in April" : status.statusText}
      </span>
    </div>
  );
}
