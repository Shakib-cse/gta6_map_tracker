"use client";

import { useState } from "react";
import {
  X,
  MapPinPlus,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  CATEGORY_LIST,
  type LeonidaRegion,
  type LocationCategory,
} from "@/data/locations";
import { useMapStore } from "@/store/useMapStore";

const REGIONS: LeonidaRegion[] = [
  "Vice City",
  "Vice Beach",
  "Starfish Island",
  "Leonida Keys",
  "Grassrivers",
  "Port Gellhorn",
  "Lake Leonida",
  "Kelly County",
  "Ambrosia Hills",
];

export default function SubmitLocationModal() {
  const isOpen = useMapStore((state) => state.isSubmitModalOpen);
  const setSubmitModalOpen = useMapStore((state) => state.setSubmitModalOpen);
  const lastClickedCoords = useMapStore((state) => state.lastClickedCoords);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<LocationCategory>("cash");
  const [region, setRegion] = useState<LeonidaRegion>("Vice City");
  const [rewardLabel, setRewardLabel] = useState("");
  const [rewardValue, setRewardValue] = useState("10000");
  const [coordsInput, setCoordsInput] = useState("");
  const [tip, setTip] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const effectiveCoords =
    coordsInput.trim() ||
    (lastClickedCoords
      ? `[${lastClickedCoords[0]}, ${lastClickedCoords[1]}]`
      : "[500, 500]");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 3) {
      setError("Please enter a descriptive Location Title (at least 3 chars).");
      return;
    }
    if (rewardLabel.trim().length < 2) {
      setError("Please enter an Estimated Reward label (e.g. $12,000 + SMG).");
      return;
    }
    if (tip.trim().length < 10) {
      setError(
        "Please provide a short tactical tip or description (at least 10 chars)."
      );
      return;
    }

    const coordMatch = effectiveCoords.match(
      /^\s*\[?\s*(\d{1,4})\s*,\s*(\d{1,4})\s*\]?\s*$/
    );
    if (!coordMatch) {
      setError("Coordinates must be in [y, x] format between 0 and 1000.");
      return;
    }

    const y = Math.min(1000, Math.max(0, Number(coordMatch[1])));
    const x = Math.min(1000, Math.max(0, Number(coordMatch[2])));
    const slug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const submissionObject = {
      id: `${category}-${slug}`,
      slug,
      title: title.trim(),
      category,
      region,
      rewardLabel: rewardLabel.trim(),
      rewardValue: Number(rewardValue) || 5000,
      description: tip.trim(),
      tip: tip.trim(),
      coords: [y, x],
    };

    setSubmittedPayload(JSON.stringify(submissionObject, null, 2));
  };

  const handleCopyPayload = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleClose = () => {
    setError(null);
    setSubmittedPayload(null);
    setSubmitModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-location-title"
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900/95 p-6 text-zinc-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/15 text-pink-400">
              <MapPinPlus className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="submit-location-title"
                className="text-base font-bold text-white"
              >
                Submit a Leonida Loot Location
              </h2>
              <p className="text-xs text-zinc-400">
                Found a hidden cash briefcase, hideout, or Waink spawn? Share it
                with the community.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:border-zinc-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="loc-title"
              className="mb-1 block text-xs font-semibold text-zinc-300"
            >
              Location Title *
            </label>
            <input
              id="loc-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Venetian Causeway Submerged Safe"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:border-pink-500/50 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="loc-category"
                className="mb-1 block text-xs font-semibold text-zinc-300"
              >
                Category *
              </label>
              <select
                id="loc-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as LocationCategory)
                }
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white focus:border-pink-500/50 focus:outline-none"
              >
                {CATEGORY_LIST.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="loc-region"
                className="mb-1 block text-xs font-semibold text-zinc-300"
              >
                Region *
              </label>
              <select
                id="loc-region"
                value={region}
                onChange={(e) => setRegion(e.target.value as LeonidaRegion)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white focus:border-pink-500/50 focus:outline-none"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="loc-reward"
                className="mb-1 block text-xs font-semibold text-zinc-300"
              >
                Estimated Reward Label *
              </label>
              <input
                id="loc-reward"
                type="text"
                value={rewardLabel}
                onChange={(e) => setRewardLabel(e.target.value)}
                placeholder="e.g., $15,000 + Heavy Pistol"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:border-pink-500/50 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="loc-value"
                className="mb-1 block text-xs font-semibold text-zinc-300"
              >
                Numeric Cash Value ($)
              </label>
              <input
                id="loc-value"
                type="number"
                min={0}
                step={500}
                value={rewardValue}
                onChange={(e) => setRewardValue(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-white focus:border-pink-500/50 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="loc-coords"
              className="mb-1 flex items-center justify-between text-xs font-semibold text-zinc-300"
            >
              <span>Map Coordinates [y, x] *</span>
              <span className="font-normal text-zinc-500">
                Tip: Enable ?dev=true to click &amp; pick coords
              </span>
            </label>
            <input
              id="loc-coords"
              type="text"
              value={coordsInput}
              onChange={(e) => setCoordsInput(e.target.value)}
              placeholder={effectiveCoords}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-amber-300 placeholder:text-zinc-500 focus:border-pink-500/50 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="loc-tip"
              className="mb-1 block text-xs font-semibold text-zinc-300"
            >
              Tactical Tip &amp; Description *
            </label>
            <textarea
              id="loc-tip"
              rows={3}
              value={tip}
              onChange={(e) => setTip(e.target.value)}
              placeholder="Explain exact entry route, required gear (lockpick, duffel bag), and nearby guards..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-white placeholder:text-zinc-600 focus:border-pink-500/50 focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {submittedPayload && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Validated Location Entry Ready!</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyPayload}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/30"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy TypeScript Snippet</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-36 overflow-auto rounded-lg bg-zinc-950 p-2.5 font-mono text-[11px] text-zinc-300">
                {submittedPayload}
              </pre>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-500/40 bg-pink-500/20 px-4 py-2 text-xs font-bold text-pink-300 transition-colors hover:bg-pink-500/30"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Generate &amp; Submit Pin</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
