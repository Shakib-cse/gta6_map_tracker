"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Search,
  EyeOff,
  RotateCcw,
  Download,
  MapPinPlus,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  Circle,
  Terminal,
  HeartHandshake,
  SlidersHorizontal,
  X,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import {
  CATEGORY_LIST,
  LOOT_LOCATIONS,
  type LocationCategory,
} from "@/data/locations";
import { useMapStore } from "@/store/useMapStore";
import AdSlot from "@/components/monetization/AdSlot";
import AffiliateCard from "@/components/monetization/AffiliateCard";

const emptySubscribe = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function MapSidebar() {
  const hydrated = useHydrated();
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const collectedIds = useMapStore((state) => state.collectedIds);
  const activeCategories = useMapStore((state) => state.activeCategories);
  const hideCollected = useMapStore((state) => state.hideCollected);
  const searchQuery = useMapStore((state) => state.searchQuery);
  const devMode = useMapStore((state) => state.devMode);
  const isMobileDrawerOpen = useMapStore((state) => state.isMobileDrawerOpen);

  const toggleCategory = useMapStore((state) => state.toggleCategory);
  const setAllCategories = useMapStore((state) => state.setAllCategories);
  const setHideCollected = useMapStore((state) => state.setHideCollected);
  const setSearchQuery = useMapStore((state) => state.setSearchQuery);
  const setSelectedPinId = useMapStore((state) => state.setSelectedPinId);
  const toggleCollected = useMapStore((state) => state.toggleCollected);
  const resetProgress = useMapStore((state) => state.resetProgress);
  const setExportModalOpen = useMapStore((state) => state.setExportModalOpen);
  const setSubmitModalOpen = useMapStore((state) => state.setSubmitModalOpen);
  const setDevMode = useMapStore((state) => state.setDevMode);
  const setMobileDrawerOpen = useMapStore(
    (state) => state.setMobileDrawerOpen
  );

  const safeCollectedIds = hydrated ? collectedIds : [];
  const safeActiveCategories = hydrated
    ? activeCategories
    : { cash: true, hideout: true, car: true, fence: true };
  const safeHideCollected = hydrated ? hideCollected : false;

  const filteredLocations = LOOT_LOCATIONS.filter((loc) => {
    if (!safeActiveCategories[loc.category]) return false;
    if (safeHideCollected && safeCollectedIds.includes(loc.id)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.region.toLowerCase().includes(q) ||
        loc.rewardLabel.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getCategoryCounts = (catId: LocationCategory) => {
    const total = LOOT_LOCATIONS.filter((l) => l.category === catId).length;
    const collected = LOOT_LOCATIONS.filter(
      (l) => l.category === catId && safeCollectedIds.includes(l.id)
    ).length;
    return { collected, total };
  };

  const buyMeCoffeeUrl =
    process.env.NEXT_PUBLIC_BUYMEACOFFEE_URL ||
    "https://www.buymeacoffee.com";

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Search Bar */}
      <div className="border-b border-zinc-800/80 p-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pins, regions, weapons, rewards..."
            aria-label="Search map locations"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 py-2 pr-8 pl-9 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-pink-500/50 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Inner Controls */}
      <div className="flex-1 space-y-4 overflow-y-auto p-3.5">
        {/* Category Filters */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Loot Categories
            </span>
            <div className="flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => setAllCategories(true)}
                className="font-semibold text-amber-400 hover:underline"
              >
                All
              </button>
              <span className="text-zinc-700">|</span>
              <button
                type="button"
                onClick={() => setAllCategories(false)}
                className="font-semibold text-zinc-400 hover:text-zinc-200 hover:underline"
              >
                None
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            {CATEGORY_LIST.map((cat) => {
              const active = safeActiveCategories[cat.id];
              const { collected, total } = getCategoryCounts(cat.id);
              return (
                <div
                  key={cat.id}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 transition-all ${
                    active
                      ? "border-zinc-800 bg-zinc-950/80 text-zinc-100"
                      : "border-zinc-900 bg-zinc-950/30 text-zinc-500 opacity-60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className="flex flex-1 items-center gap-2.5 text-left"
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full shadow-sm"
                      style={{
                        backgroundColor: active ? cat.color : "#52525b",
                      }}
                    />
                    <span className="text-xs font-semibold leading-tight">
                      {cat.label}
                    </span>
                  </button>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] font-bold text-zinc-300">
                      {collected}/{total}
                    </span>
                    <Link
                      href={`/locations/${cat.id}`}
                      title={`Open ${cat.shortLabel} SEO Directory`}
                      className="rounded p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hide Collected Switch (Dev Coord Picker hidden unless ?dev=true is in URL) */}
        <div className="space-y-2 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="hide-collected-switch"
              className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-zinc-200"
            >
              <EyeOff className="h-3.5 w-3.5 text-pink-400" />
              <span>Hide Collected Pins</span>
            </label>
            <button
              id="hide-collected-switch"
              type="button"
              role="switch"
              aria-checked={safeHideCollected}
              onClick={() => setHideCollected(!safeHideCollected)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                safeHideCollected ? "bg-pink-500" : "bg-zinc-800"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                  safeHideCollected ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {devMode && (
            <div className="flex items-center justify-between border-t border-zinc-800/70 pt-2">
              <label
                htmlFor="dev-mode-switch"
                className="flex cursor-pointer items-center gap-2 text-xs font-medium text-cyan-300"
              >
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>Dev Coord Picker Active (?dev=true)</span>
              </label>
              <button
                id="dev-mode-switch"
                type="button"
                role="switch"
                aria-checked={devMode}
                onClick={() => setDevMode(false)}
                className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-cyan-500 transition-colors"
              >
                <span className="pointer-events-none inline-block h-4 w-4 translate-x-4 transform rounded-full bg-white shadow transition-transform" />
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            <Download className="h-3.5 w-3.5 text-cyan-400" />
            <span>Backup / Restore</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmitModalOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-pink-500/30 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-300 transition-colors hover:bg-pink-500/20"
          >
            <MapPinPlus className="h-3.5 w-3.5" />
            <span>Submit Location</span>
          </button>
        </div>

        {/* Reset Progress Button */}
        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-800/80 bg-zinc-950/50 px-3 py-1.5 text-[11px] font-medium text-zinc-400 transition-colors hover:border-red-500/40 hover:text-red-300"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-1.5">
              <span className="text-[11px] font-semibold text-red-300">
                Clear all {safeCollectedIds.length} collected pins?
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-red-500 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-red-600"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Pin Jumper List */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Active Targets ({filteredLocations.length})
            </span>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:underline"
            >
              <BookOpen className="h-3 w-3" />
              <span>Strategy Guides</span>
            </Link>
          </div>

          <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
            {filteredLocations.length === 0 ? (
              <p className="rounded-xl border border-zinc-800/60 bg-zinc-950/40 p-3 text-center text-xs text-zinc-500">
                No locations match your active filters.
              </p>
            ) : (
              filteredLocations.map((loc) => {
                const isCollected = safeCollectedIds.includes(loc.id);
                return (
                  <div
                    key={loc.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 transition-colors ${
                      isCollected
                        ? "border-emerald-500/20 bg-emerald-950/15 text-zinc-400"
                        : "border-zinc-800/80 bg-zinc-950/70 text-zinc-200 hover:border-zinc-700"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPinId(loc.id);
                        setMobileDrawerOpen(false);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p
                        className={`truncate text-xs font-semibold ${
                          isCollected
                            ? "text-emerald-300/80 line-through"
                            : "text-zinc-100"
                        }`}
                      >
                        {loc.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-zinc-400">
                        <span>{loc.region}</span>
                        <span>•</span>
                        <span className="font-mono text-amber-300/90">
                          ${loc.rewardValue.toLocaleString("en-US")}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCollected(loc.id)}
                      aria-label={
                        isCollected
                          ? `Mark ${loc.title} as uncollected`
                          : `Mark ${loc.title} as collected`
                      }
                      className={`rounded-lg p-1.5 transition-colors ${
                        isCollected
                          ? "text-emerald-400 hover:bg-emerald-500/20"
                          : "text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                      }`}
                    >
                      {isCollected ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Monetization: Affiliate Card + Sidebar AdSlot */}
        <AffiliateCard compact />
        <AdSlot variant="sidebar" />
      </div>

      {/* Sidebar Footer: Buy Me a Coffee */}
      <div className="border-t border-zinc-800/80 bg-zinc-950/90 px-4 py-2.5">
        <a
          href={buyMeCoffeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-300/90 transition-colors hover:text-amber-200"
        >
          <HeartHandshake className="h-3.5 w-3.5 text-pink-400" />
          <span>Support this free map (Buy Me a Coffee)</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Left Sidebar */}
      <aside
        aria-label="Map Controls Sidebar"
        className={`relative z-[1000] hidden h-full shrink-0 border-r border-zinc-800/90 bg-zinc-900/95 backdrop-blur-xl transition-all duration-300 md:block ${
          desktopCollapsed ? "w-0 overflow-hidden border-r-0" : "w-80 lg:w-96"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop Collapse / Expand Toggle Tab */}
      <button
        type="button"
        onClick={() => setDesktopCollapsed((prev) => !prev)}
        aria-label={
          desktopCollapsed ? "Expand map sidebar" : "Collapse map sidebar"
        }
        className={` absolute top-4 z-[1001] hidden h-9 items-center gap-1.5 rounded-r-xl border border-l-0 border-zinc-700/80 bg-zinc-900/95 px-2.5 text-xs font-semibold text-zinc-200 shadow-lg backdrop-blur-md transition-all hover:bg-zinc-800 md:flex ${
          desktopCollapsed ? "left-0" : "left-80 lg:left-96"
        }`}
      >
        {desktopCollapsed ? (
          <>
            <PanelLeftOpen className="h-4 w-4 text-pink-400" />
            <span>Filters</span>
          </>
        ) : (
          <PanelLeftClose className="h-4 w-4 text-zinc-400" />
        )}
      </button>

      {/* Mobile Floating Slide-Over Drawer Toggle Buttons (< 768px) */}
      <button
        type="button"
        onClick={() => setMobileDrawerOpen(true)}
        aria-label="Open filters and checklist drawer"
        className="absolute top-24 left-3 z-[1001] flex items-center gap-1.5 rounded-xl border border-pink-500/40 bg-zinc-950/95 px-3 py-2 text-xs font-bold text-white shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden"
      >
        <SlidersHorizontal className="h-4 w-4 text-pink-400" />
        <span>Filters ({filteredLocations.length})</span>
      </button>

      {/* Mobile Toggleable Left Slide-Over Drawer (< 768px) */}
      {isMobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Loot Filters and Checklist Drawer"
          className="fixed inset-0 z-[1500] flex md:hidden"
        >
          {/* Backdrop */}
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
          />

          {/* Slide-Over Panel */}
          <div className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col overflow-hidden border-r border-zinc-800 bg-zinc-900/98 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-pink-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-100">
                  Leonida Filters &amp; Checklist
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close mobile filter drawer"
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
