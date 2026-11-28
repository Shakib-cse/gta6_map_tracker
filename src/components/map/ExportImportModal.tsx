"use client";

import { useState } from "react";
import {
  X,
  Copy,
  Check,
  Upload,
  Download,
  AlertCircle,
  CheckCircle2,
  FileJson,
} from "lucide-react";
import { useMapStore } from "@/store/useMapStore";

export default function ExportImportModal() {
  const isOpen = useMapStore((state) => state.isExportModalOpen);
  const setExportModalOpen = useMapStore((state) => state.setExportModalOpen);
  const collectedIds = useMapStore((state) => state.collectedIds);
  const exportProgress = useMapStore((state) => state.exportProgress);
  const importProgress = useMapStore((state) => state.importProgress);

  const [format, setFormat] = useState<"base64" | "json">("base64");
  const [copied, setCopied] = useState(false);
  const [importInput, setImportInput] = useState("");
  const [importStatus, setImportStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  if (!isOpen) return null;

  const exportValue =
    format === "base64"
      ? exportProgress()
      : JSON.stringify(
          {
            version: 1,
            app: "leonida-loot-tracker-v1",
            collectedIds,
          },
          null,
          2
        );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    const res = importProgress(importInput);
    if (res.success) {
      setImportStatus({
        type: "success",
        message: `Successfully restored ${res.count} collected location${
          res.count === 1 ? "" : "s"
        }!`,
      });
      setImportInput("");
    } else {
      setImportStatus({
        type: "error",
        message: res.error || "Invalid backup code.",
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-import-title"
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900/95 p-6 text-zinc-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-400">
              <FileJson className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="export-import-title"
                className="text-base font-bold text-white"
              >
                Backup &amp; Restore Progress
              </h2>
              <p className="text-xs text-zinc-400">
                Sync your Leonida checklist across PC, console &amp; mobile
                without an account
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setImportStatus(null);
              setExportModalOpen(false);
            }}
            aria-label="Close modal"
            className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 hover:border-zinc-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Export Section */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-300">
              <Download className="h-3.5 w-3.5 text-amber-400" />
              <span>1. Export Current Backup ({collectedIds.length} Pins)</span>
            </label>
            <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setFormat("base64")}
                className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                  format === "base64"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Base64 String
              </button>
              <button
                type="button"
                onClick={() => setFormat("json")}
                className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                  format === "json"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Raw JSON
              </button>
            </div>
          </div>

          <div className="relative">
            <textarea
              readOnly
              rows={3}
              value={exportValue}
              aria-label="Exported backup string"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 p-3 font-mono text-xs text-zinc-300 focus:border-amber-500/50 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2 text-xs font-bold text-amber-300 transition-colors hover:bg-amber-500/25"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">
                    Copied Backup String to Clipboard!
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Backup Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Import Section */}
        <form
          onSubmit={handleImport}
          className="mt-6 border-t border-zinc-800 pt-5"
        >
          <label
            htmlFor="import-backup-textarea"
            className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-300"
          >
            <Upload className="h-3.5 w-3.5 text-cyan-400" />
            <span>2. Restore from Backup Code or JSON</span>
          </label>
          <textarea
            id="import-backup-textarea"
            rows={3}
            value={importInput}
            onChange={(e) => {
              setImportInput(e.target.value);
              setImportStatus(null);
            }}
            placeholder="Paste your LLT1:... Base64 backup code or JSON payload here..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 p-3 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-500/50 focus:outline-none"
          />

          {importStatus && (
            <div
              className={`mt-2 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                importStatus.type === "success"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-red-500/30 bg-red-500/10 text-red-300"
              }`}
            >
              {importStatus.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{importStatus.message}</span>
            </div>
          )}

          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setImportStatus(null);
                setExportModalOpen(false);
              }}
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              Close
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/20 px-4 py-2 text-xs font-bold text-cyan-300 transition-colors hover:bg-cyan-500/30"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Restore Progress</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
