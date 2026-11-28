import Link from "next/link";
import {
  MapPin,
  BookOpen,
  ArrowRight,
  DollarSign,
  ShieldCheck,
  Sparkles,
  Compass,
} from "lucide-react";
import {
  CATEGORY_LIST,
  LOOT_LOCATIONS,
  TOTAL_LOOT_COUNT,
  TOTAL_POSSIBLE_REWARD_VALUE,
  getLocationsByCategory,
} from "@/data/locations";
import { STRATEGY_GUIDES } from "@/data/guides";
import InteractiveMapShell from "@/components/map/InteractiveMapShell";
import AdSlot from "@/components/monetization/AdSlot";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://leonidalootmap.com";

export default function HomePage() {
  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Leonida Loot Map — GTA 6 Interactive Map & Loot Tracker",
    url: SITE_URL,
    applicationCategory: "GameApplication",
    operatingSystem: "All",
    description:
      "Interactive GTA 6 map and client-side collectible tracker covering 25 high-value Hidden Cash packages, Gang Hideouts, Waink Exotic Car spawns, and Black Market Fences across the State of Leonida.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Custom L.CRS.Simple flat tactical map of Vice City and Leonida",
      "Instant localStorage progress tracking with Base64/JSON backup and restore",
      "Deep-linkable map pins (/?pin=id) and developer coordinate picker (/?dev=true)",
      "25 verified high-value stashes worth $570,500+ in early-game rewards",
    ],
  };

  return (
    <div className="flex flex-col bg-zinc-950">
      {/* JSON-LD WebApplication Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      {/* Interactive Map Canvas + Sidebar + Floating HUD */}
      <InteractiveMapShell />

      {/* Below-the-Fold SEO Content Hub & Programmatic Directory Links */}
      <section className="border-t border-zinc-800/80 bg-gradient-to-b from-zinc-950 via-zinc-900/40 to-zinc-950 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top AdSense Responsive Banner */}
          <div className="mb-12">
            <AdSlot variant="banner" />
          </div>

          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-pink-300">
              <Sparkles className="h-3.5 w-3.5" />
              State of Leonida Field Atlas
            </span>
            <h1 className="mt-3 bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-2xl font-black tracking-tight text-transparent sm:text-4xl">
              Leonida Loot Map — GTA 6 Interactive Map &amp; Loot Tracker
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Track all{" "}
              <strong className="text-zinc-200">
                {TOTAL_LOOT_COUNT} high-value targets
              </strong>{" "}
              worth{" "}
              <strong className="text-amber-300">
                ${TOTAL_POSSIBLE_REWARD_VALUE.toLocaleString("en-US")}
              </strong>{" "}
              across Vice City, Vice Beach, Starfish Island, Leonida Keys,
              Grassrivers, and Port Gellhorn. Your checklist syncs automatically
              to your browser with zero login required.
            </p>
          </div>

          {/* 4 Programmatic Category Hub Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_LIST.map((cat) => {
              const items = getLocationsByCategory(cat.id);
              const categoryTotalValue = items.reduce(
                (acc, item) => acc + item.rewardValue,
                0
              );
              return (
                <Link
                  key={cat.id}
                  href={`/locations/${cat.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5 transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cat.badgeClasses}`}
                      >
                        {items.length} Locations
                      </span>
                      <span className="font-mono text-xs font-bold text-amber-300">
                        ${categoryTotalValue.toLocaleString("en-US")}
                      </span>
                    </div>
                    <h2 className="mt-3 text-base font-bold text-white group-hover:text-pink-300">
                      {cat.label}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {cat.heroSubtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-cyan-400 group-hover:text-cyan-300">
                    <span>Browse {cat.shortLabel} Directory</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Featured Strategy Guides Section */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  <BookOpen className="h-4 w-4" />
                  <span>Tactical Economy &amp; Walkthroughs</span>
                </div>
                <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                  GTA 6 Money &amp; Strategy Guides
                </h2>
              </div>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-400 hover:text-pink-300"
              >
                <span>View All Strategy Guides</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {STRATEGY_GUIDES.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-6 transition-all hover:border-pink-500/40 hover:bg-zinc-900"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-bold text-cyan-300">
                        {guide.heroBadge}
                      </span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-zinc-400">{guide.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-white group-hover:text-amber-300 sm:text-lg">
                      {guide.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {guide.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs">
                    <span className="text-zinc-500">
                      Includes {guide.relatedPinIds.length} Interactive Map Pins
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-pink-400 group-hover:translate-x-0.5">
                      Read Full Guide <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Deep-Link Directory Table for Crawlability */}
          <div className="mt-16 rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                  <Compass className="h-5 w-5 text-amber-400" />
                  <span>Complete Leonida High-Value Loot Index (25 Pins)</span>
                </h2>
                <p className="text-xs text-zinc-400">
                  Click any location below to focus its exact coordinate pin on
                  the interactive map above.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                  Total Value: ${TOTAL_POSSIBLE_REWARD_VALUE.toLocaleString("en-US")}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                  Chapter 1 Verified
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {LOOT_LOCATIONS.map((loc) => (
                <a
                  key={loc.id}
                  href={`/?pin=${loc.id}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3.5 py-2.5 text-xs transition-colors hover:border-amber-500/40 hover:bg-zinc-900"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-zinc-200">
                      {loc.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <MapPin className="h-3 w-3 text-pink-400" />
                      <span>{loc.region}</span>
                      <span>•</span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        [{loc.coords[0]}, {loc.coords[1]}]
                      </span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                    ${loc.rewardValue.toLocaleString("en-US")}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
