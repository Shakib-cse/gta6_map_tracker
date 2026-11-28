"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  DollarSign,
  CheckCircle2,
  Circle,
  Sparkles,
  ExternalLink,
  Filter,
} from "lucide-react";
import {
  CATEGORY_METADATA,
  type LocationCategory,
  type LootLocation,
} from "@/data/locations";
import { useMapStore } from "@/store/useMapStore";

const emptySubscribe = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface CategoryLocationDirectoryProps {
  category: LocationCategory;
  locations: LootLocation[];
}

export default function CategoryLocationDirectory({
  category,
  locations,
}: CategoryLocationDirectoryProps) {
  const hydrated = useHydrated();
  const [query, setQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<string>("all");

  const collectedIds = useMapStore((state) => state.collectedIds);
  const toggleCollected = useMapStore((state) => state.toggleCollected);

  const safeCollectedIds = hydrated ? collectedIds : [];
  const meta = CATEGORY_METADATA[category];

  const regions = Array.from(new Set(locations.map((loc) => loc.region)));

  const filtered = locations.filter((loc) => {
    if (regionFilter !== "all" && loc.region !== regionFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.region.toLowerCase().includes(q) ||
        loc.rewardLabel.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        loc.tip.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const collectedInCategory = locations.filter((l) =>
    safeCollectedIds.includes(l.id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Filter & Progress Controls Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${meta.shortLabel.toLowerCase()} by title, region, or reward...`}
              aria-label={`Search ${meta.label}`}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2 pr-4 pl-9 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-pink-500/50 focus:outline-none"
            />
          </div>

          {/* Region Dropdown */}
          <div className="flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-zinc-400" />
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              aria-label="Filter by Leonida region"
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:border-pink-500/50 focus:outline-none"
            >
              <option value="all">All Regions ({locations.length})</option>
              {regions.map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Progress Pill */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 sm:justify-end">
          <span className="text-xs font-semibold text-zinc-400">
            Category Progress:
          </span>
          <span className="font-mono text-xs font-black text-emerald-400">
            {collectedInCategory} / {locations.length} Collected
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((loc) => {
          const isCollected = safeCollectedIds.includes(loc.id);
          return (
            <article
              key={loc.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                isCollected
                  ? "border-emerald-500/30 bg-emerald-950/10"
                  : "border-zinc-800/90 bg-zinc-900/50 hover:border-zinc-700"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${meta.badgeClasses}`}
                  >
                    {meta.shortLabel}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-pink-400" />
                      {loc.region}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      [{loc.coords[0]}, {loc.coords[1]}]
                    </span>
                  </div>
                </div>

                <h2 className="mt-3 text-lg font-bold text-white">
                  {loc.title}
                </h2>

                <div className="mt-2.5 flex items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-bold text-amber-300">
                      {loc.rewardLabel}
                    </span>
                  </div>
                  <span className="rounded bg-zinc-950/80 px-2 py-0.5 font-mono text-xs font-black text-emerald-400">
                    ${loc.rewardValue.toLocaleString("en-US")}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-300">
                  {loc.description}
                </p>

                <div className="mt-3 rounded-xl border border-zinc-800/90 bg-zinc-950/80 p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                    <Sparkles className="h-3 w-3" />
                    <span>Tactical Tip</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {loc.tip}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5 border-t border-zinc-800/80 pt-4">
                <Link
                  href={`/?pin=${loc.id}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-pink-500/40 bg-pink-500/15 px-3.5 py-2 text-xs font-bold text-pink-200 transition-colors hover:bg-pink-500/25"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>View on Map</span>
                </Link>

                <button
                  type="button"
                  onClick={() => toggleCollected(loc.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                    isCollected
                      ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-300"
                      : "border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  {isCollected ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Collected</span>
                    </>
                  ) : (
                    <>
                      <Circle className="h-3.5 w-3.5" />
                      <span>Mark Collected</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick Reference Summary Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/40">
        <div className="border-b border-zinc-800 px-5 py-3.5">
          <h3 className="text-sm font-bold text-white">
            {meta.label} — Coordinate &amp; Payout Reference Table
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-zinc-800 bg-zinc-950/80 text-[11px] uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-4 py-3">Location Title</th>
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3">Reward</th>
                <th className="px-4 py-3">Coords [y, x]</th>
                <th className="px-4 py-3 text-right">Interactive Pin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {filtered.map((loc) => (
                <tr key={loc.id} className="hover:bg-zinc-900/60">
                  <td className="px-4 py-3 font-semibold text-zinc-100">
                    {loc.title}
                  </td>
                  <td className="px-4 py-3 text-zinc-300">{loc.region}</td>
                  <td className="px-4 py-3 text-amber-300">
                    {loc.rewardLabel}
                  </td>
                  <td className="px-4 py-3 font-mono text-zinc-400">
                    [{loc.coords[0]}, {loc.coords[1]}]
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/?pin=${loc.id}`}
                      className="inline-flex items-center gap-1 font-bold text-pink-400 hover:text-pink-300 hover:underline"
                    >
                      <span>View on Map</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
