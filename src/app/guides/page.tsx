import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Clock,
  MapPin,
  Sparkles,
  Compass,
} from "lucide-react";
import { STRATEGY_GUIDES } from "@/data/guides";
import { CATEGORY_LIST, getLocationById } from "@/data/locations";
import AdSlot from "@/components/monetization/AdSlot";
import AffiliateCard from "@/components/monetization/AffiliateCard";

export const metadata: Metadata = {
  title: "GTA 6 Money & Strategy Guides Hub — Leonida Economy & Raid Walkthroughs",
  description:
    "In-depth GTA 6 strategy guides covering Chapter 1 fast money routes, BuckMe Bank interest protection, Duffel Bag loot capacity, Leonida Keys hidden cash, Gang Hideout raids, and Waink App exotic car theft.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "GTA 6 Money & Strategy Guides Hub | Leonida Loot Map",
    description:
      "Master the State of Leonida underground economy with verified coordinate walkthroughs and interactive map pin links.",
    url: "/guides",
    type: "website",
  },
};

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-zinc-950 py-10 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Link */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-bold text-zinc-200 transition-colors hover:border-pink-500/40 hover:text-pink-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Interactive Map</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <header className="rounded-3xl border border-zinc-800/90 bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-zinc-950 p-6 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            Leonida Tactical Field Manuals
          </span>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl">
            GTA 6 Money &amp; Strategy Guides Hub
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Every guide below is cross-referenced directly with our{" "}
            <Link
              href="/"
              className="font-semibold text-pink-400 underline decoration-pink-500/40 underline-offset-4 hover:text-pink-300"
            >
              Interactive Leonida Loot Map
            </Link>
            . Learn how to protect your Chapter 1 bankroll with BuckMe Bank,
            optimize Duffel Bag contraband slots, breach all 7 Gang Hideouts in
            stealth, and export Waink App hypercars at 100% condition.
          </p>
        </header>

        {/* AdSlot Banner */}
        <div className="my-8">
          <AdSlot variant="banner" />
        </div>

        {/* Guides Grid + Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {STRATEGY_GUIDES.map((guide) => {
              const pinnedLocations = guide.relatedPinIds
                .map((id) => getLocationById(id))
                .filter((loc) => loc !== undefined);

              return (
                <article
                  key={guide.slug}
                  className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-bold text-cyan-300">
                      {guide.heroBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-amber-400" />
                      {guide.readTime}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400">
                      Updated {guide.updatedAt}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-black text-white sm:text-2xl">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="transition-colors hover:text-amber-300"
                    >
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {guide.subtitle}
                  </p>

                  {/* Key Takeaways Preview */}
                  <div className="mt-4 rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      Key Tactical Takeaways
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                      {guide.keyTakeaways.slice(0, 2).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Map Pin Chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-semibold text-zinc-400">
                      Featured Map Pins:
                    </span>
                    {pinnedLocations.map((loc) => (
                      <Link
                        key={loc.id}
                        href={`/?pin=${loc.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-pink-500/40 hover:text-pink-300"
                      >
                        <MapPin className="h-3 w-3 text-pink-400" />
                        <span>{loc.title}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                    <span className="text-xs text-zinc-400">
                      By {guide.author}
                    </span>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-pink-500/40 bg-pink-500/15 px-4 py-2 text-xs font-bold text-pink-200 transition-colors hover:bg-pink-500/25"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Read Full Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-zinc-200">
                <Compass className="h-4 w-4 text-amber-400" />
                <span>Browse by Loot Category</span>
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Jump to our programmatic coordinate directories:
              </p>
              <div className="mt-3.5 space-y-2">
                {CATEGORY_LIST.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/locations/${cat.id}`}
                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-500/40 hover:text-amber-300"
                  >
                    <span>{cat.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                  </Link>
                ))}
              </div>
            </div>

            <AffiliateCard />
            <AdSlot variant="sidebar" />
          </aside>
        </div>
      </div>
    </div>
  );
}
