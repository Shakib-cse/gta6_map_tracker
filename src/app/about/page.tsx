import type { Metadata } from "next";
import Link from "next/link";
import {
  Map,
  ShieldCheck,
  Compass,
  Database,
  Sparkles,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import {
  TOTAL_LOOT_COUNT,
  TOTAL_POSSIBLE_REWARD_VALUE,
} from "@/data/locations";

export const metadata: Metadata = {
  title: "About Leonida Loot Map — Editorial Mission & Interactive GTA 6 Atlas",
  description:
    "Learn about Leonida Loot Map, an independent fan-built interactive map, collectible checklist, and economy strategy atlas for Grand Theft Auto VI.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 py-12 text-zinc-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-800/90 bg-gradient-to-br from-zinc-900/90 via-zinc-900/50 to-zinc-950 p-6 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-pink-300">
            <Sparkles className="h-3.5 w-3.5" />
            About This Project
          </span>

          <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl">
            Built for Completionists Exploring the State of Leonida
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            <strong>Leonida Loot Map</strong> is an independent, fan-engineered
            interactive cartography and progression tracker created for{" "}
            <em>Grand Theft Auto VI</em> players. Our mission is simple: deliver
            a zero-bloat, lightning-fast interactive map and verified strategy
            encyclopedia that works seamlessly on desktop monitors and mobile
            phones while you play on console.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
              <Compass className="h-5 w-5 text-amber-400" />
              <div className="mt-2 font-mono text-xl font-black text-white">
                {TOTAL_LOOT_COUNT} Verified Pins
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Hand-tested coordinates across Vice City, Leonida Keys,
                Grassrivers &amp; Port Gellhorn.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
              <Database className="h-5 w-5 text-cyan-400" />
              <div className="mt-2 font-mono text-xl font-black text-white">
                100% Local Sync
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Instant <code className="text-zinc-300">localStorage</code>{" "}
                persistence with portable Base64/JSON backup codes.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <div className="mt-2 font-mono text-xl font-black text-amber-300">
                ${TOTAL_POSSIBLE_REWARD_VALUE.toLocaleString("en-US")}
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Tracked Chapter 1 cash stashes, raid vaults, and Waink export
                commissions.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-300">
            <section>
              <h2 className="text-lg font-bold text-white">
                Our Editorial &amp; Verification Standards
              </h2>
              <p className="mt-2">
                Many gaming maps suffer from cluttered markers, vague one-line
                descriptions, or mandatory account sign-ups just to check off
                ten collectibles. Every pin and strategy guide on Leonida Loot
                Map is written and structured by dedicated open-world completionists.
                For each location, we document:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs text-zinc-300 sm:text-sm">
                <li>
                  Exact <code className="text-amber-300">[y, x]</code> grid
                  coordinates on our custom{" "}
                  <code className="text-cyan-300">L.CRS.Simple</code> 1000×1000
                  Leonida projection.
                </li>
                <li>
                  Verified cash payouts, contraband brick counts, and weapon
                  crate unlocks.
                </li>
                <li>
                  Step-by-step tactical entry tips (alarm breaker locations,
                  required duffel bags or lockpicks, and optimal getaway routes).
                </li>
                <li>
                  Shareable deep links (<code className="text-pink-300">/?pin=&lt;id&gt;</code>)
                  so squads can coordinate raids and stash runs effortlessly.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                Privacy-First Architecture (Zero Mandatory Accounts)
              </h2>
              <p className="mt-2">
                We believe you shouldn&apos;t have to hand over your email
                address just to track which Hidden Cash briefcases or Waink
                exotic cars you&apos;ve collected. Your checklist progress lives
                directly inside your browser via the{" "}
                <code className="text-zinc-200">leonida-loot-tracker-v1</code>{" "}
                storage key. When you want to move your progress from your
                desktop PC to your smartphone, our built-in{" "}
                <strong>Backup / Restore</strong> tool generates a compact
                Base64 string in one click.
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5">
              <h2 className="text-base font-bold text-white">
                Unofficial Fan Project Disclaimer
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Leonida Loot Map is an unofficial, fan-created companion resource
                and is not affiliated with, endorsed, sponsored, or approved by
                Rockstar Games, Take-Two Interactive Software, Inc., or any of
                their subsidiaries. All game titles, character names, vehicle
                brands, and in-universe region names are trademarks of their
                respective owners and are referenced strictly for informational
                and editorial purposes under fair use.
              </p>
            </section>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-800 pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-pink-500/40 bg-pink-500/20 px-5 py-2.5 text-xs font-bold text-pink-200 transition-colors hover:bg-pink-500/30"
            >
              <Map className="h-4 w-4" />
              <span>Open Interactive Map</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-bold text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <BookOpen className="h-4 w-4" />
              <span>Explore Money &amp; Strategy Guides</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
