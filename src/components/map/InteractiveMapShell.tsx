"use client";

import { Suspense, useEffect } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Compass } from "lucide-react";
import { getLocationById } from "@/data/locations";
import { useMapStore } from "@/store/useMapStore";
import MapSidebar from "@/components/map/MapSidebar";
import ProgressHud from "@/components/map/ProgressHud";
import DevCoordPicker from "@/components/map/DevCoordPicker";
import ExportImportModal from "@/components/map/ExportImportModal";
import SubmitLocationModal from "@/components/map/SubmitLocationModal";

const LootMapClient = dynamic(() => import("@/components/map/LootMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-1 flex-col items-center justify-center bg-zinc-950 p-6 text-center">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-500/30 bg-zinc-900/90 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
        <Compass className="h-8 w-8 animate-spin text-pink-400" />
      </div>
      <p className="mt-4 bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text text-sm font-black uppercase tracking-widest text-transparent">
        Initializing Leonida Tactical Map...
      </p>
      <p className="mt-1 text-xs text-zinc-500">
        Loading L.CRS.Simple satellite grid &amp; 25 high-value loot pins
      </p>
    </div>
  ),
});

function UrlQuerySync() {
  const searchParams = useSearchParams();
  const setSelectedPinId = useMapStore((state) => state.setSelectedPinId);
  const setDevMode = useMapStore((state) => state.setDevMode);

  useEffect(() => {
    const pinParam = searchParams.get("pin");
    const devParam = searchParams.get("dev");

    if (pinParam && getLocationById(pinParam)) {
      setSelectedPinId(pinParam);
    }

    if (devParam === "true" || devParam === "1") {
      setDevMode(true);
    }
  }, [searchParams, setSelectedPinId, setDevMode]);

  return null;
}

export default function InteractiveMapShell() {
  return (
    <div className="relative flex h-[calc(100vh-3.5rem)] min-h-[560px] w-full overflow-hidden bg-zinc-950">
      <Suspense fallback={null}>
        <UrlQuerySync />
      </Suspense>

      <MapSidebar />

      <div className="relative flex h-full flex-1 overflow-hidden">
        <ProgressHud />
        <LootMapClient />
        <DevCoordPicker />
      </div>

      <ExportImportModal />
      <SubmitLocationModal />
    </div>
  );
}
