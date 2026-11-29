"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import L from "leaflet";
import {
  MapContainer,
  ImageOverlay,
  Marker,
  Popup,
  useMap,
  useMapEvents,
  ZoomControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  CheckCircle2,
  Circle,
  Copy,
  Check,
  MapPin,
  Sparkles,
  DollarSign,
} from "lucide-react";
import {
  CATEGORY_METADATA,
  LOOT_LOCATIONS,
  MAP_BOUNDS,
  getLocationById,
  type LocationCategory,
  type LootLocation,
} from "@/data/locations";
import { useMapStore } from "@/store/useMapStore";

// Patch Leaflet Map lifecycle for React 19 <Activity> (Cache Components) & react-leaflet v5:
// Prevents MapContainer's useEffect cleanup from destroying _controlCorners ("bottomright")
// while preserving the Map instance across client-side route transitions.
if (typeof window !== "undefined") {
  const proto = L.Map.prototype as unknown as {
    _initContainer: (id: HTMLElement | string) => void;
    _patchedForReact19?: boolean;
    remove: () => L.Map;
  };

  if (!proto._patchedForReact19) {
    const origInitContainer = proto._initContainer;
    proto._initContainer = function (id: HTMLElement | string) {
      const el =
        typeof id === "string" ? document.getElementById(id) : (id as HTMLElement);
      if (el && "_leaflet_id" in el) {
        delete (el as { _leaflet_id?: number })._leaflet_id;
        el.innerHTML = "";
      }
      return origInitContainer.call(this, id);
    };

    proto.remove = function () {
      return this as unknown as L.Map;
    };

    proto._patchedForReact19 = true;
  }
}

const emptySubscribe = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const CATEGORY_SVG_PATHS: Record<LocationCategory, string> = {
  cash: `<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  hideout: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.2" fill="none"/><line x1="22" y1="12" x2="18" y2="12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="6" y1="12" x2="2" y2="12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="12" y1="6" x2="12" y2="2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="12" y1="22" x2="12" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  car: `<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="7" cy="17" r="2" stroke="currentColor" stroke-width="2.1" fill="none"/><circle cx="17" cy="17" r="2" stroke="currentColor" stroke-width="2.1" fill="none"/>`,
  fence: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
};

const CHECKMARK_SVG_PATH = `<polyline points="20 6 9 17 4 12" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;

function createCategoryDivIcon(
  category: LocationCategory,
  isCollected: boolean,
  isSelected: boolean
): L.DivIcon {
  const meta = CATEGORY_METADATA[category];
  const color = isCollected ? "#22c55e" : meta.color;
  const opacity = isCollected ? "0.68" : "1";
  const scale = isSelected ? "scale(1.18)" : "scale(1)";
  const ringShadow = isSelected
    ? `0 0 0 4px ${color}55, 0 0 20px ${color}`
    : `0 0 14px ${color}80`;
  const innerSvg = isCollected
    ? CHECKMARK_SVG_PATH
    : CATEGORY_SVG_PATHS[category];

  const html = `
    <div style="
      width: 36px;
      height: 36px;
      opacity: ${opacity};
      transform: ${scale};
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    ">
      <div style="
        width: 32px;
        height: 32px;
        border-radius: 9999px;
        background: rgba(9, 9, 11, 0.92);
        border: 2.5px solid ${color};
        box-shadow: ${ringShadow};
        color: ${color};
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg viewBox="0 0 24 24" width="16" height="16">
          ${innerSvg}
        </svg>
      </div>
      <div style="
        position: absolute;
        bottom: -3px;
        width: 8px;
        height: 8px;
        background: ${color};
        transform: rotate(45deg);
        border-right: 1.5px solid rgba(9, 9, 11, 0.9);
        border-bottom: 1.5px solid rgba(9, 9, 11, 0.9);
      "></div>
    </div>
  `;

  return L.divIcon({
    className: "leonida-custom-pin",
    html,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -34],
  });
}

function createDevCrosshairIcon(): L.DivIcon {
  return L.divIcon({
    className: "leonida-dev-pin",
    html: `
      <div style="
        width: 28px;
        height: 28px;
        border-radius: 9999px;
        border: 2px dashed #06b6d4;
        background: rgba(6, 182, 212, 0.2);
        box-shadow: 0 0 16px rgba(6, 182, 212, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="width: 6px; height: 6px; border-radius: 9999px; background: #22d3ee;"></div>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

interface MapInteractionControllerProps {
  markerRefs: React.MutableRefObject<Record<string, L.Marker | null>>;
}

function MapInteractionController({
  markerRefs,
}: MapInteractionControllerProps) {
  const map = useMap();
  const selectedPinId = useMapStore((state) => state.selectedPinId);
  const devMode = useMapStore((state) => state.devMode);
  const setLastClickedCoords = useMapStore(
    (state) => state.setLastClickedCoords
  );

  // Recalculate Leaflet container dimensions when Next.js 16 <Activity> unhides the route.
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 50);
    return () => clearTimeout(timer);
  }, [map]);

  useMapEvents({
    click(e) {
      if (!devMode) return;
      const y = Math.max(0, Math.min(1000, Math.round(e.latlng.lat)));
      const x = Math.max(0, Math.min(1000, Math.round(e.latlng.lng)));
      setLastClickedCoords([y, x]);
    },
  });

  useEffect(() => {
    if (!selectedPinId) return;
    const loc = getLocationById(selectedPinId);
    if (!loc) return;

    const targetZoom = Math.max(map.getZoom(), 1);
    map.flyTo(loc.coords, targetZoom, {
      animate: true,
      duration: 0.8,
    });

    const timer = setTimeout(() => {
      const marker = markerRefs.current[selectedPinId];
      if (marker) {
        marker.openPopup();
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [selectedPinId, map, markerRefs]);

  return null;
}

function MarkerPopupCard({
  location,
  isCollected,
  onToggleCollected,
}: {
  location: LootLocation;
  isCollected: boolean;
  onToggleCollected: (id: string) => void;
}) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [imgError, setImgError] = useState(false);
  const meta = CATEGORY_METADATA[location.category];
  const rewardText = location.reward || location.rewardLabel;

  const handleCopyDeepLink = async () => {
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const url = `${origin}/?pin=${location.id}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="w-[272px] bg-[#12151e] text-zinc-100 sm:w-[312px]">
      {/* Top 16:9 Aspect-Video Image Container with Reward Badge & Fallback */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-zinc-800/90 bg-zinc-950">
        {location.image && !imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={location.image}
            alt={location.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#12151e] via-zinc-900 to-zinc-950 p-4 text-center">
            <MapPin className="h-6 w-6 text-pink-400/80" />
            <span className="mt-1 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              {location.region} • [{location.coords[0]}, {location.coords[1]}]
            </span>
          </div>
        )}

        {/* Dark Gradient Scrim for Badge Readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12151e] via-transparent to-black/40" />

        {/* Top-Left Category Badge */}
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${meta.badgeClasses}`}
        >
          {meta.shortLabel}
        </span>

        {/* Bottom-Left Reward Badge inside Image Container */}
        <div className="absolute right-2.5 bottom-2 left-2.5 flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1 truncate rounded-lg border border-amber-500/40 bg-zinc-950/90 px-2.5 py-1 text-[11px] font-bold text-amber-300 shadow-lg backdrop-blur-md">
            <DollarSign className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span className="truncate">{rewardText}</span>
          </span>
          <span className="shrink-0 rounded-md border border-emerald-500/30 bg-zinc-950/90 px-2 py-1 font-mono text-[11px] font-black text-emerald-400 shadow-lg backdrop-blur-md">
            ${location.rewardValue.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-3.5">
        {/* Region Tag + Deep Link Button */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/90 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
            <MapPin className="h-3 w-3 text-pink-400" />
            {location.region}
          </span>

          <button
            type="button"
            onClick={handleCopyDeepLink}
            title={`Copy deep link (/?pin=${location.id})`}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 text-[10px] font-semibold text-zinc-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
          >
            {copiedLink ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Share Pin</span>
              </>
            )}
          </button>
        </div>

        {/* Title */}
        <h3 className="mt-2 text-sm font-black tracking-tight text-white sm:text-base">
          {location.title}
        </h3>

        {/* Concise Description */}
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
          {location.description}
        </p>

        {/* Tactical Tip */}
        <div className="mt-2.5 rounded-xl border border-zinc-800/90 bg-zinc-950/80 p-2.5">
          <div className="mb-0.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            <Sparkles className="h-3 w-3" />
            <span>Tactical Tip</span>
          </div>
          <p className="text-[11px] leading-relaxed text-zinc-300">
            {location.tip}
          </p>
        </div>

        {/* Full-Width Interactive Button to Toggle "Mark as Collected" / "✓ Collected" */}
        <button
          type="button"
          onClick={() => onToggleCollected(location.id)}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all active:scale-[0.99] ${
            isCollected
              ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
              : "border-pink-500/50 bg-gradient-to-r from-pink-500/25 via-amber-500/20 to-pink-500/25 text-white shadow-[0_0_15px_rgba(236,72,153,0.2)] hover:border-pink-400 hover:bg-pink-500/30"
          }`}
        >
          {isCollected ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>✓ Collected</span>
            </>
          ) : (
            <>
              <Circle className="h-4 w-4 text-pink-300" />
              <span>Mark as Collected</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function LootMap() {
  const hydrated = useHydrated();
  const markerRefs = useRef<Record<string, L.Marker | null>>({});
  const [mapImageUrl, setMapImageUrl] = useState("/images/leonida-map.jpg");

  const collectedIds = useMapStore((state) => state.collectedIds);
  const activeCategories = useMapStore((state) => state.activeCategories);
  const hideCollected = useMapStore((state) => state.hideCollected);
  const searchQuery = useMapStore((state) => state.searchQuery);
  const selectedPinId = useMapStore((state) => state.selectedPinId);
  const devMode = useMapStore((state) => state.devMode);
  const lastClickedCoords = useMapStore((state) => state.lastClickedCoords);

  const toggleCollected = useMapStore((state) => state.toggleCollected);
  const setSelectedPinId = useMapStore((state) => state.setSelectedPinId);

  const safeCollectedIds = hydrated ? collectedIds : [];
  const safeActiveCategories = hydrated
    ? activeCategories
    : { cash: true, hideout: true, car: true, fence: true };
  const safeHideCollected = hydrated ? hideCollected : false;

  const visibleLocations = LOOT_LOCATIONS.filter((loc) => {
    // Always keep deep-linked / selected pin visible so flyTo + openPopup succeeds
    if (selectedPinId === loc.id) return true;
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

  return (
    <div className="relative h-full w-full flex-1 bg-zinc-950">
      <MapContainer
        crs={L.CRS.Simple}
        bounds={MAP_BOUNDS}
        center={[500, 500]}
        zoom={0}
        minZoom={-1}
        maxZoom={3}
        zoomSnap={0.25}
        zoomDelta={0.5}
        maxBounds={[
          [-150, -150],
          [1150, 1150],
        ]}
        maxBoundsViscosity={0.85}
        zoomControl={false}
        attributionControl={false}
        className="h-full w-full bg-zinc-950 focus:outline-none"
      >
        <ZoomControl position="bottomright" />

        <ImageOverlay
          url={mapImageUrl}
          bounds={MAP_BOUNDS}
          eventHandlers={{
            error: () => {
              if (mapImageUrl !== "/images/leonida-map.svg") {
                setMapImageUrl("/images/leonida-map.svg");
              }
            },
          }}
        />

        <MapInteractionController markerRefs={markerRefs} />

        {visibleLocations.map((location) => {
          const isCollected = safeCollectedIds.includes(location.id);
          const isSelected = selectedPinId === location.id;
          const icon = createCategoryDivIcon(
            location.category,
            isCollected,
            isSelected
          );

          return (
            <Marker
              key={location.id}
              position={location.coords}
              icon={icon}
              ref={(el) => {
                markerRefs.current[location.id] = el;
              }}
              eventHandlers={{
                click: () => {
                  setSelectedPinId(location.id);
                },
              }}
            >
              <Popup
                className="leonida-dark-popup"
                maxWidth={340}
                minWidth={280}
              >
                <MarkerPopupCard
                  location={location}
                  isCollected={isCollected}
                  onToggleCollected={toggleCollected}
                />
              </Popup>
            </Marker>
          );
        })}

        {/* Dev Coordinate Picker Temporary Marker */}
        {devMode && lastClickedCoords && (
          <Marker
            position={lastClickedCoords}
            icon={createDevCrosshairIcon()}
          />
        )}
      </MapContainer>
    </div>
  );
}
