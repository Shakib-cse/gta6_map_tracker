"use client";

import { useEffect } from "react";

export type AdSlotVariant = "sidebar" | "banner" | "in-article";

interface AdSlotProps {
  variant?: AdSlotVariant;
  slotId?: string;
  className?: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const VARIANT_STYLES: Record<
  AdSlotVariant,
  { container: string; dimensions: string; format: string }
> = {
  sidebar: {
    container: "min-h-[200px] w-full",
    dimensions: "300 × 250 Sidebar Display",
    format: "rectangle",
  },
  banner: {
    container: "min-h-[90px] w-full max-w-4xl mx-auto",
    dimensions: "728 × 90 Responsive Banner",
    format: "horizontal",
  },
  "in-article": {
    container: "min-h-[120px] w-full my-6",
    dimensions: "Fluid In-Article Native Unit",
    format: "fluid",
  },
};

export default function AdSlot({
  variant = "sidebar",
  slotId = "1234567890",
  className = "",
  label = "Sponsored Display",
}: AdSlotProps) {
  const adsEnabled = process.env.NEXT_PUBLIC_ENABLE_ADS === "true";
  const clientId =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-0000000000000000";
  const config = VARIANT_STYLES[variant];

  useEffect(() => {
    if (!adsEnabled) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not yet initialized or blocked by client adblocker
    }
  }, [adsEnabled]);

  if (adsEnabled) {
    return (
      <aside
        aria-label={label}
        className={`relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-2 ${config.container} ${className}`}
      >
        <div className="mb-1 flex items-center justify-between px-1">
          <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-500">
            Advertisement
          </span>
        </div>
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format={config.format}
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label={label}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 px-4 py-4 text-center ${config.container} ${className}`}
    >
      <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500/70" />
        AdSense Slot ({variant})
      </span>
      <p className="text-xs font-medium text-zinc-400">{config.dimensions}</p>
      <p className="mt-1 max-w-xs text-[11px] text-zinc-500">
        Set{" "}
        <code className="rounded bg-zinc-950 px-1 py-0.5 font-mono text-[10px] text-amber-400/90">
          NEXT_PUBLIC_ENABLE_ADS=true
        </code>{" "}
        to activate live Google AdSense units.
      </p>
    </aside>
  );
}
