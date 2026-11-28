"use client";

import { useState } from "react";
import { Terminal, Copy, Check, X, Crosshair } from "lucide-react";
import { useMapStore } from "@/store/useMapStore";

export default function DevCoordPicker() {
  const devMode = useMapStore((state) => state.devMode);
  const setDevMode = useMapStore((state) => state.setDevMode);
  const lastClickedCoords = useMapStore((state) => state.lastClickedCoords);

  const [copiedType, setCopiedType] = useState<"coords" | "snippet" | null>(
    null
  );

  if (!devMode) return null;

  const coordsText = lastClickedCoords
    ? `[${lastClickedCoords[0]}, ${lastClickedCoords[1]}]`
    : "[500, 500]";

  const tsSnippet = `{
  id: "cash-new-leonida-stash",
  slug: "new-leonida-stash",
  title: "New Leonida Stash",
  category: "cash",
  region: "Vice City",
  rewardLabel: "$10,000 Cash Bundle",
  rewardValue: 10000,
  description: "Describe the stash location and landmarks here.",
  tip: "Add tactical entry or getaway tip here.",
  coords: ${coordsText},
},`;

  const copyText = async (text: string, type: "coords" | "snippet") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="pointer-events-auto absolute right-3 bottom-16 z-[1000] w-80 rounded-2xl border border-cyan-500/40 bg-zinc-950/95 p-3.5 text-zinc-100 shadow-[0_8px_30px_rgba(6,182,212,0.2)] backdrop-blur-xl sm:bottom-4">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/20 text-cyan-400">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Dev Coordinate Picker
            </h3>
            <p className="text-[10px] text-zinc-400">
              Click anywhere on the map canvas
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDevMode(false)}
          aria-label="Close developer coordinate picker"
          className="rounded-md p-1 text-zinc-400 hover:bg-zinc-900 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-2.5">
        <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-2">
          <div className="flex items-center gap-2">
            <Crosshair className="h-4 w-4 text-pink-400" />
            <span className="text-xs text-zinc-400">Coords [y, x]:</span>
          </div>
          <code className="font-mono text-xs font-bold text-amber-300">
            {lastClickedCoords ? coordsText : "Click map..."}
          </code>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => copyText(coordsText, "coords")}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            {copiedType === "coords" ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied [y, x]</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy [y, x]</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText(tsSnippet, "snippet")}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1.5 text-[11px] font-bold text-cyan-300 transition-colors hover:bg-cyan-500/25"
          >
            {copiedType === "snippet" ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied TS!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy TS Object</span>
              </>
            )}
          </button>
        </div>

        {lastClickedCoords && (
          <pre className="mt-2 max-h-28 overflow-x-auto rounded-lg border border-zinc-800/80 bg-zinc-900/70 p-2 font-mono text-[10px] leading-tight text-zinc-400">
            {tsSnippet}
          </pre>
        )}
      </div>
    </div>
  );
}
