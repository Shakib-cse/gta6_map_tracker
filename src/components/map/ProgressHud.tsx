"use client";

import { useSyncExternalStore } from "react";
import { DollarSign, CheckCircle2, Trophy } from "lucide-react";
import {
  LOOT_LOCATIONS,
  TOTAL_LOOT_COUNT,
  TOTAL_POSSIBLE_REWARD_VALUE,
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

export default function ProgressHud() {
  const hydrated = useHydrated();
  const collectedIds = useMapStore((state) => state.collectedIds);

  const safeCollectedIds = hydrated ? collectedIds : [];
  const collectedCount = safeCollectedIds.length;
  const percentage =
    TOTAL_LOOT_COUNT > 0
      ? Math.round((collectedCount / TOTAL_LOOT_COUNT) * 100)
      : 0;

  const collectedValue = LOOT_LOCATIONS.reduce((sum, loc) => {
    return safeCollectedIds.includes(loc.id) ? sum + loc.rewardValue : sum;
  }, 0);

  return (
    <div className="pointer-events-none absolute top-3 left-1/2 z-[1000] w-[94%] max-w-xl -translate-x-1/2 sm:w-auto sm:min-w-[460px]">
      <div className="pointer-events-auto rounded-2xl border border-zinc-800/90 bg-zinc-950/90 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Collected Counter */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
              {collectedCount === TOTAL_LOOT_COUNT ? (
                <Trophy className="h-4 w-4 text-amber-400" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                  Collected: {collectedCount} / {TOTAL_LOOT_COUNT}
                </span>
                <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                  {percentage}%
                </span>
              </div>
              <p className="text-[10px] text-zinc-400">
                Leonida Stashes, Vaults &amp; Waink Targets
              </p>
            </div>
          </div>

          {/* Right: Estimated Loot Value Collected ($) */}
          <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5">
            <DollarSign className="h-4 w-4 text-amber-400" />
            <div className="text-right">
              <div className="font-mono text-xs font-black tracking-tight text-amber-300 sm:text-sm">
                ${collectedValue.toLocaleString("en-US")}
              </div>
              <div className="text-[9px] font-medium uppercase tracking-wider text-amber-200/70">
                of ${TOTAL_POSSIBLE_REWARD_VALUE.toLocaleString("en-US")} Haul
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Neon Progress Bar */}
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/90">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-emerald-400 transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
