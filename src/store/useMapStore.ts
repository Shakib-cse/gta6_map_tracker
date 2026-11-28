"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  LOOT_LOCATIONS,
  type LocationCategory,
} from "@/data/locations";

export interface MapStoreState {
  collectedIds: string[];
  activeCategories: Record<LocationCategory, boolean>;
  hideCollected: boolean;
  searchQuery: string;
  selectedPinId: string | null;
  devMode: boolean;
  lastClickedCoords: [number, number] | null;
  isExportModalOpen: boolean;
  isSubmitModalOpen: boolean;
  isMobileDrawerOpen: boolean;

  // Actions
  toggleCollected: (id: string) => void;
  setCollected: (id: string, collected: boolean) => void;
  toggleCategory: (category: LocationCategory) => void;
  setAllCategories: (enabled: boolean) => void;
  setHideCollected: (hide: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedPinId: (id: string | null) => void;
  setDevMode: (enabled: boolean) => void;
  setLastClickedCoords: (coords: [number, number] | null) => void;
  setExportModalOpen: (open: boolean) => void;
  setSubmitModalOpen: (open: boolean) => void;
  setMobileDrawerOpen: (open: boolean) => void;
  resetProgress: () => void;
  exportProgress: () => string;
  importProgress: (payload: string) => {
    success: boolean;
    count: number;
    error?: string;
  };
}

const VALID_LOCATION_IDS = new Set(LOOT_LOCATIONS.map((loc) => loc.id));

const DEFAULT_CATEGORIES: Record<LocationCategory, boolean> = {
  cash: true,
  hideout: true,
  car: true,
  fence: true,
};

export const useMapStore = create<MapStoreState>()(
  persist(
    (set, get) => ({
      collectedIds: [],
      activeCategories: { ...DEFAULT_CATEGORIES },
      hideCollected: false,
      searchQuery: "",
      selectedPinId: null,
      devMode: false,
      lastClickedCoords: null,
      isExportModalOpen: false,
      isSubmitModalOpen: false,
      isMobileDrawerOpen: false,

      toggleCollected: (id) =>
        set((state) => {
          const exists = state.collectedIds.includes(id);
          const next = exists
            ? state.collectedIds.filter((item) => item !== id)
            : [...state.collectedIds, id];
          return { collectedIds: next };
        }),

      setCollected: (id, collected) =>
        set((state) => {
          const exists = state.collectedIds.includes(id);
          if (collected && !exists) {
            return { collectedIds: [...state.collectedIds, id] };
          }
          if (!collected && exists) {
            return {
              collectedIds: state.collectedIds.filter((item) => item !== id),
            };
          }
          return state;
        }),

      toggleCategory: (category) =>
        set((state) => ({
          activeCategories: {
            ...state.activeCategories,
            [category]: !state.activeCategories[category],
          },
        })),

      setAllCategories: (enabled) =>
        set({
          activeCategories: {
            cash: enabled,
            hideout: enabled,
            car: enabled,
            fence: enabled,
          },
        }),

      setHideCollected: (hide) => set({ hideCollected: hide }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedPinId: (id) => set({ selectedPinId: id }),

      setDevMode: (enabled) =>
        set({
          devMode: enabled,
          lastClickedCoords: enabled ? get().lastClickedCoords : null,
        }),

      setLastClickedCoords: (coords) => set({ lastClickedCoords: coords }),

      setExportModalOpen: (open) => set({ isExportModalOpen: open }),

      setSubmitModalOpen: (open) => set({ isSubmitModalOpen: open }),

      setMobileDrawerOpen: (open) => set({ isMobileDrawerOpen: open }),

      resetProgress: () => set({ collectedIds: [] }),

      exportProgress: () => {
        const payload = {
          version: 1,
          app: "leonida-loot-tracker-v1",
          exportedAt: "2026-11-21",
          collectedIds: get().collectedIds,
        };
        const jsonStr = JSON.stringify(payload);
        if (typeof window !== "undefined" && typeof window.btoa === "function") {
          return `LLT1:${window.btoa(encodeURIComponent(jsonStr))}`;
        }
        return jsonStr;
      },

      importProgress: (rawInput) => {
        const trimmed = rawInput.trim();
        if (!trimmed) {
          return {
            success: false,
            count: 0,
            error: "Please paste a backup string or JSON array first.",
          };
        }

        try {
          let jsonString = trimmed;
          if (trimmed.startsWith("LLT1:")) {
            const b64 = trimmed.slice(5).trim();
            jsonString = decodeURIComponent(window.atob(b64));
          } else if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
            // Try base64 decode directly
            try {
              const decoded = window.atob(trimmed);
              jsonString = decoded.startsWith("%")
                ? decodeURIComponent(decoded)
                : decoded;
            } catch {
              return {
                success: false,
                count: 0,
                error: "Unrecognized backup format. Use a valid LLT1 Base64 code or JSON string.",
              };
            }
          }

          const parsed: unknown = JSON.parse(jsonString);
          let candidateIds: unknown[] = [];

          if (Array.isArray(parsed)) {
            candidateIds = parsed;
          } else if (
            parsed &&
            typeof parsed === "object" &&
            "collectedIds" in parsed &&
            Array.isArray((parsed as { collectedIds: unknown }).collectedIds)
          ) {
            candidateIds = (parsed as { collectedIds: unknown[] }).collectedIds;
          } else {
            return {
              success: false,
              count: 0,
              error: "Backup payload does not contain a valid collectedIds list.",
            };
          }

          const validIds = Array.from(
            new Set(
              candidateIds.filter(
                (id): id is string =>
                  typeof id === "string" && VALID_LOCATION_IDS.has(id)
              )
            )
          );

          set({ collectedIds: validIds });
          return {
            success: true,
            count: validIds.length,
          };
        } catch {
          return {
            success: false,
            count: 0,
            error: "Failed to parse backup string. Please verify the code wasn't truncated.",
          };
        }
      },
    }),
    {
      name: "leonida-loot-tracker-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        collectedIds: state.collectedIds,
        activeCategories: state.activeCategories,
        hideCollected: state.hideCollected,
      }),
    }
  )
);
