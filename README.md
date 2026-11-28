# Leonida Loot Map — GTA 6 Interactive Map & Loot Tracker

A production-ready, high-performance, SEO-optimized interactive game map and collectible checklist web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Leaflet (`react-leaflet` + `L.CRS.Simple`)**, **Zustand (`persist` middleware)**, and **Lucide React**.

---

## ✨ Key Features

- **Custom Flat Game-Map Engine (`L.CRS.Simple`):** Renders a custom `[0, 0]` to `[1000, 1000]` coordinate canvas with smooth zoom (`minZoom={-1}`, `maxZoom={3}`), `maxBounds` locking, and built-in fallback handling between `/images/leonida-map.jpg` and `/images/leonida-map.svg`.
- **25 Pre-Seeded High-Value Locations ($570,500+ Total Haul):**
  - 🟡 **Hidden Cash & Drug Packages (`cash`):** 8 locations (`#eab308`)
  - 🔴 **Gang Hideouts & Illegal Ops (`hideout`):** 7 locations (`#ef4444`)
  - 🔵 **Exotic Cars & Waink Targets (`car`):** 6 locations (`#3b82f6`)
  - 🟣 **Safehouses & Fences/Dealers (`fence`):** 4 locations (`#a855f7`)
- **Zero-Backend Progress Tracking:** Uses `zustand/middleware` (`persist`) synced to `localStorage` (`leonida-loot-tracker-v1`) plus a **Backup / Restore Modal** supporting portable `LLT1:` Base64 strings and raw JSON.
- **Deep Linking (`/?pin=<id>`) & Developer Coordinate Picker (`/?dev=true`):** Shareable URLs fly directly to any marker and open its tactical popup.
- **Programmatic SEO & Google AdSense Compliance:**
  - Static category directories (`/locations/cash`, `/locations/hideout`, `/locations/car`, `/locations/fence`)
  - 4 long-form (600+ words each) GTA 6 money & strategy guides (`/guides` and `/guides/[slug]`)
  - Full legal compliance pages (`/about`, `/contact`, `/privacy-policy`, `/terms`)
  - Auto-generated `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and JSON-LD (`WebApplication` & `Article`) structured data.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:3000` in your browser.

---

## 🗺️ 1. Replacing the Placeholder Map with a 4K Leonida Map Image

Out of the box, the application includes both a high-resolution dark Vice City / Leonida tactical radar map at `public/images/leonida-map.jpg` and a vector fallback at `public/images/leonida-map.svg`.

To swap in your own 4K (`3840x3840` or `4096x4096`) custom map image:

1. Export your 4K map image in **1:1 square aspect ratio** (recommended: `.jpg` or `.webp` optimized to ~1.5–3 MB for fast mobile loading).
2. Save and overwrite the file at:
   ```text
   public/images/leonida-map.jpg
   ```
3. Because `LootMap.tsx` maps `MAP_BOUNDS = [[0, 0], [1000, 1000]]` across the image overlay, `[0, 0]` corresponds to the **bottom-left (South-West)** corner and `[1000, 1000]` corresponds to the **top-right (North-East)** corner regardless of whether your image is `2000x2000` or `4096x4096`.

---

## 🛠️ 2. Using `?dev=true` to Quickly Add New Map Coordinates

You don't need to guess pixel coordinates when adding new stashes, hideouts, or car spawns:

1. Open the map with `?dev=true` in the URL:
   ```text
   http://localhost:3000/?dev=true
   ```
   *(Alternatively, toggle the **"Dev Coord Picker (?dev=true)"** switch in the left sidebar).*
2. Click anywhere on the map canvas. A cyan crosshair pin will appear at that exact spot, and the **Dev Coordinate Picker** panel in the bottom-right corner will show the exact `[y, x]` coordinates.
3. Click **"Copy TS Object"** to copy a ready-to-paste `LootLocation` TypeScript snippet to your clipboard:
   ```ts
   {
     id: "cash-new-leonida-stash",
     slug: "new-leonida-stash",
     title: "New Leonida Stash",
     category: "cash",
     region: "Vice City",
     rewardLabel: "$10,000 Cash Bundle",
     rewardValue: 10000,
     description: "Describe the stash location and landmarks here.",
     tip: "Add tactical entry or getaway tip here.",
     coords: [512, 734],
   },
   ```
4. Paste the object into the `LOOT_LOCATIONS` array in `src/data/locations.ts`. The top HUD counters, category counts, programmatic `/locations/[category]` pages, and search index update automatically.

---

## 💰 3. Configuring Google AdSense, Affiliate Links & Environment Variables

Create a `.env.local` file in the root directory (and configure the same variables in your Vercel Project Settings):

```env
# Base Canonical Site URL (used by metadata, OpenGraph, sitemap.xml, robots.txt, and JSON-LD)
NEXT_PUBLIC_SITE_URL=https://leonidalootmap.com

# Google AdSense Configuration
# Keep NEXT_PUBLIC_ENABLE_ADS=false during development or before AdSense approval.
# Set to "true" once your domain is approved in Google AdSense.
NEXT_PUBLIC_ENABLE_ADS=false
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX

# Affiliate & Monetization Links (used in AffiliateCard.tsx & Sidebar/Footer)
NEXT_PUBLIC_AFFILIATE_PSN_URL=https://www.amazon.com/dp/YOUR_PSN_TAG
NEXT_PUBLIC_AFFILIATE_XBOX_URL=https://www.amazon.com/dp/YOUR_XBOX_TAG
NEXT_PUBLIC_AFFILIATE_GEAR_URL=https://www.amazon.com/dp/YOUR_HEADSET_TAG
NEXT_PUBLIC_BUYMEACOFFEE_URL=https://www.buymeacoffee.com/yourhandle
```

> **AdSense Approval Tip:** Leave `NEXT_PUBLIC_ENABLE_ADS=false` while building traffic, or include your AdSense `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXX" crossOrigin="anonymous"></script>` in `src/app/layout.tsx` once your site is ready for review. All four mandatory compliance pages (`/about`, `/contact`, `/privacy-policy`, `/terms`) and 2,500+ words of original strategy guides (`/guides/[slug]`) are already pre-built and linked in the global footer.

---

## 🌐 4. Deploying to Vercel & Submitting `/sitemap.xml` to Google Search Console

1. **Push to GitHub / GitLab:**
   ```bash
   git add .
   git commit -m "feat: release Leonida Loot Map v1"
   git push origin main
   ```
2. **Import into Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new) and import your repository.
   - Add your `NEXT_PUBLIC_SITE_URL` and optional monetization variables under **Environment Variables**.
   - Click **Deploy**.
3. **Submit Sitemap to Google Search Console:**
   - Open [Google Search Console](https://search.google.com/search-console) and add your domain property.
   - Navigate to **Indexing → Sitemaps** in the left menu.
   - Enter `sitemap.xml` (e.g., `https://leonidalootmap.com/sitemap.xml`) and click **Submit**.
   - Google will automatically discover `/`, all `/locations/[category]` directories, all `/guides/[slug]` strategy articles, and the legal pages.
