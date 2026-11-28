import Link from "next/link";
import { Map, Shield, BookOpen, Compass, HeartHandshake } from "lucide-react";
import { CATEGORY_LIST } from "@/data/locations";
import { STRATEGY_GUIDES } from "@/data/guides";

export default function Footer() {
  const buyMeCoffeeUrl =
    process.env.NEXT_PUBLIC_BUYMEACOFFEE_URL ||
    "https://www.buymeacoffee.com";

  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Disclaimer */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-pink-500/40 bg-pink-500/15 text-pink-400">
                <Map className="h-4 w-4" />
              </span>
              <span className="bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text text-sm font-black uppercase tracking-wider text-transparent">
                Leonida Loot Map
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-zinc-400">
              High-precision interactive map, collectible checklist, and early-game
              money strategy hub for Grand Theft Auto VI players exploring Vice
              City, Leonida Keys, Grassrivers, and Port Gellhorn.
            </p>
            <div className="pt-1">
              <a
                href={buyMeCoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>Support this free map (Buy Me a Coffee)</span>
              </a>
            </div>
          </div>

          {/* Column 2: Programmatic SEO Location Directories */}
          <div>
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-200">
              <Compass className="h-3.5 w-3.5 text-amber-400" />
              <span>Loot Directories</span>
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/"
                  className="text-zinc-400 transition-colors hover:text-pink-400"
                >
                  Full Interactive Leonida Map (25 Pins)
                </Link>
              </li>
              {CATEGORY_LIST.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/locations/${cat.id}`}
                    className="text-zinc-400 transition-colors hover:text-amber-300"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Strategy Guides */}
          <div>
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-200">
              <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
              <span>GTA 6 Money Guides</span>
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/guides"
                  className="font-medium text-cyan-400/90 transition-colors hover:text-cyan-300"
                >
                  All Strategy &amp; Economy Guides →
                </Link>
              </li>
              {STRATEGY_GUIDES.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="line-clamp-1 text-zinc-400 transition-colors hover:text-zinc-200"
                  >
                    {guide.title.split(":")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal & AdSense Compliance */}
          <div>
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-200">
              <Shield className="h-3.5 w-3.5 text-pink-400" />
              <span>Editorial &amp; Legal</span>
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/about"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  About Leonida Loot Map
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Contact &amp; Submit Corrections
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Privacy Policy &amp; Cookie Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Terms of Service &amp; Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Disclaimer Bar */}
        <div className="mt-10 border-t border-zinc-900 pt-6 text-[11px] leading-relaxed text-zinc-500">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p>
              © 2026 Leonida Loot Map. All client progress is stored locally on
              your device via <code className="text-zinc-400">localStorage</code>.
            </p>
            <p className="max-w-xl sm:text-right">
              Unofficial fan-made community tool. Not affiliated with, endorsed,
              sponsored, or approved by Rockstar Games, Take-Two Interactive, or
              their subsidiaries. All trademarks belong to their respective owners.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
