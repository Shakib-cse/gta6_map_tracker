import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Map,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  DollarSign,
  BookOpen,
} from "lucide-react";
import {
  CATEGORY_LIST,
  CATEGORY_METADATA,
  getLocationsByCategory,
  isValidCategory,
  type LocationCategory,
} from "@/data/locations";
import { STRATEGY_GUIDES } from "@/data/guides";
import CategoryLocationDirectory from "@/components/map/CategoryLocationDirectory";
import AdSlot from "@/components/monetization/AdSlot";
import AffiliateCard from "@/components/monetization/AffiliateCard";

export function generateStaticParams(): { category: LocationCategory }[] {
  return [
    { category: "cash" },
    { category: "hideout" },
    { category: "car" },
    { category: "fence" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isValidCategory(category)) {
    return {
      title: "Category Not Found",
    };
  }

  const meta = CATEGORY_METADATA[category];
  return {
    title: meta.seoTitle,
    description: meta.seoDescription,
    alternates: {
      canonical: `/locations/${category}`,
    },
    openGraph: {
      title: `${meta.seoTitle} | Leonida Loot Map`,
      description: meta.seoDescription,
      url: `/locations/${category}`,
      type: "article",
    },
  };
}

export default async function CategoryLocationsPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isValidCategory(category)) {
    notFound();
  }

  const meta = CATEGORY_METADATA[category];
  const locations = getLocationsByCategory(category);
  const totalCategoryValue = locations.reduce(
    (sum, item) => sum + item.rewardValue,
    0
  );
  const relatedGuides = STRATEGY_GUIDES.filter(
    (g) => g.category === category || g.slug === "fastest-ways-to-make-money-gta-6"
  );

  return (
    <div className="min-h-screen bg-zinc-950 py-10 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back to Map */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-bold text-zinc-200 transition-colors hover:border-pink-500/40 hover:text-pink-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Interactive Leonida Map</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORY_LIST.map((cat) => (
              <Link
                key={cat.id}
                href={`/locations/${cat.id}`}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  cat.id === category
                    ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                    : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white"
                }`}
              >
                {cat.shortLabel}
              </Link>
            ))}
          </div>
        </div>

        {/* Hero Section */}
        <header className="rounded-3xl border border-zinc-800/90 bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-zinc-950 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center rounded-md px-3 py-1 text-xs font-bold uppercase tracking-wider ${meta.badgeClasses}`}
            >
              {locations.length} Verified Locations
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
              <DollarSign className="h-3.5 w-3.5" />
              Total Haul: ${totalCategoryValue.toLocaleString("en-US")}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-4xl">
            {meta.seoTitle}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {meta.editorialIntro}
          </p>

          {/* Tactical Overview Bullets */}
          <div className="mt-6 rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Field Strategy &amp; Collection Checklist Rules
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
              {meta.tacticalOverview.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Top Banner AdSlot */}
        <div className="my-8">
          <AdSlot variant="banner" />
        </div>

        {/* Main Filterable Directory & Table */}
        <CategoryLocationDirectory category={category} locations={locations} />

        {/* Related Strategy Guides & Affiliate Sidebar Section */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">
                Related {meta.shortLabel} Strategy Guides
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 transition-all hover:border-pink-500/40 hover:bg-zinc-900"
                >
                  <div>
                    <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {guide.readTime}
                    </span>
                    <h3 className="mt-2.5 text-sm font-bold text-white group-hover:text-amber-300">
                      {guide.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-pink-400">
                    Read Strategy Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <AffiliateCard />
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <Map className="h-4 w-4 text-pink-400" />
                <span>Interactive Map Deep Linking</span>
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Every location card above links directly to its exact coordinate
                on our custom <code className="text-zinc-300">L.CRS.Simple</code>{" "}
                Leonida canvas using{" "}
                <code className="text-amber-300">/?pin=&lt;id&gt;</code>.
              </p>
              <Link
                href="/"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-pink-500/40 bg-pink-500/15 px-4 py-2 text-xs font-bold text-pink-200 hover:bg-pink-500/25"
              >
                <span>Launch Interactive Map</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
