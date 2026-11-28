"use client";

import { useEffect, useState } from "react";
import { getLiveStoreStatus, LiveStatusResult } from "@/lib/hours-config";
import { Clock } from "lucide-react";

interface StatusBadgeProps {
  showHours?: boolean;
  compact?: boolean;
  className?: string;
}

export default function StatusBadge({
  showHours = false,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  // Client-side state initialization to guarantee correct America/New_York calculation and avoid SSR mismatch
  const [status, setStatus] = useState<LiveStatusResult | null>(null);

  useEffect(() => {
    setStatus(getLiveStoreStatus());

    // Refresh status every 60 seconds
    const interval = setInterval(() => {
      setStatus(getLiveStoreStatus());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!status) {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full bg-farmhouse-cream-paper border border-farmhouse-cream-border text-farmhouse-slate/60 ${className}`}
      >
        <span className="w-2 h-2 rounded-full bg-farmhouse-slate/30" />
        <span className="text-[11px] font-semibold tracking-wide">Checking hours...</span>
      </div>
    );
  }

  // Visual state styling
  let badgeStyles = "bg-farmhouse-river/10 text-farmhouse-river-dark border-farmhouse-river/25";
  let dotStyles = "bg-farmhouse-river";
  let pingStyles = "bg-farmhouse-river";

  if (status.isOpen) {
    badgeStyles = "bg-farmhouse-river/10 text-farmhouse-river-dark border-farmhouse-river/30";
    dotStyles = "bg-farmhouse-river";
    pingStyles = "bg-farmhouse-river";
  } else if (status.isOffSeason) {
    badgeStyles = "bg-farmhouse-wood/15 text-farmhouse-slate-dark border-farmhouse-wood/30";
    dotStyles = "bg-farmhouse-wood";
    pingStyles = "bg-farmhouse-wood";
  } else {
    badgeStyles = "bg-farmhouse-rust/10 text-farmhouse-rust border-farmhouse-rust/20";
    dotStyles = "bg-farmhouse-rust";
    pingStyles = "bg-farmhouse-rust";
  }

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full border transition-all ${badgeStyles} ${className}`}
      aria-label={`Kelly's Ice Cream store status: ${status.badgeText}`}
      title={`Current season: ${status.currentSeason.name}`}
    >
      {/* Pulsing indicator dot */}
      <span className="relative flex h-2 w-2 flex-shrink-0">
        {status.isOpen && (
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${pingStyles}`}
          />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${dotStyles}`}
        />
      </span>

      {/* Main Text Label */}
      <span className="font-semibold tracking-tight text-[11px] sm:text-xs">
        {compact ? status.statusText : status.badgeText}
      </span>

      {/* Optional full schedule tooltip/detail */}
      {showHours && !compact && status.isOpen && (
        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-farmhouse-slate/75 border-l border-farmhouse-slate/20 pl-2 ml-1">
          <Clock className="w-3 h-3 text-farmhouse-river" />
          <span>Today: {status.todayHours}</span>
        </span>
      )}
    </div>
  );
}
