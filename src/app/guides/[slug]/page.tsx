import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  MapPin,
  ExternalLink,
  BookOpen,
  DollarSign,
  Calendar,
} from "lucide-react";
import { STRATEGY_GUIDES, getGuideBySlug } from "@/data/guides";
import { CATEGORY_METADATA, getLocationById } from "@/data/locations";
import AdSlot from "@/components/monetization/AdSlot";
import AffiliateCard from "@/components/monetization/AffiliateCard";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://leonidalootmap.com";

export function generateStaticParams(): { slug: string }[] {
  return STRATEGY_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.title} | Leonida Loot Map`,
      description: guide.excerpt,
      url: `/guides/${guide.slug}`,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: [guide.author],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.excerpt,
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const categoryMeta = CATEGORY_METADATA[guide.category];
  const relatedPins = guide.relatedPinIds
    .map((id) => getLocationById(id))
    .filter((loc) => loc !== undefined);
  const otherGuides = STRATEGY_GUIDES.filter((g) => g.slug !== guide.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Organization",
      name: guide.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Leonida Loot Map",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/guides/${guide.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-zinc-950 py-10 text-zinc-100">
      {/* JSON-LD Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs font-bold text-zinc-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Guides</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-500/30 bg-pink-500/10 px-3.5 py-2 text-xs font-bold text-pink-300 transition-colors hover:bg-pink-500/20"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Interactive Map</span>
            </Link>
          </div>

          <Link
            href={`/locations/${guide.category}`}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${categoryMeta.badgeClasses}`}
          >
            <span>Browse All {categoryMeta.shortLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Article Column */}
          <article className="lg:col-span-2">
            <header className="rounded-3xl border border-zinc-800/90 bg-gradient-to-br from-zinc-900/95 via-zinc-900/60 to-zinc-950 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-md border border-cyan-500/30 bg-cyan-500/15 px-2.5 py-0.5 font-bold text-cyan-300">
                  {guide.heroBadge}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                  {guide.readTime}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-pink-400" />
                  Updated {guide.updatedAt}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                {guide.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {guide.subtitle}
              </p>

              {/* Key Takeaways Box */}
              <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Executive Summary &amp; Key Takeaways
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {guide.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            {/* Article Sections */}
            <div className="mt-8 space-y-8">
              {guide.sections.map((section, index) => {
                const sectionPins = (section.featuredPinIds || [])
                  .map((id) => getLocationById(id))
                  .filter((loc) => loc !== undefined);

                return (
                  <div key={index}>
                    <section className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 sm:p-8">
                      <h2 className="text-lg font-black text-white sm:text-xl">
                        {section.heading}
                      </h2>

                      <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300">
                        {section.paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>

                      {section.bulletPoints &&
                        section.bulletPoints.length > 0 && (
                          <ul className="mt-5 space-y-2 rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 text-xs text-zinc-300 sm:text-sm">
                            {section.bulletPoints.map((bp, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                <span>{bp}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                      {/* Direct Map Pin Callouts inside Section */}
                      {sectionPins.length > 0 && (
                        <div className="mt-6 border-t border-zinc-800/80 pt-4">
                          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-pink-400">
                            Interactive Map Coordinates Referenced in This
                            Section:
                          </p>
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {sectionPins.map((loc) => (
                              <Link
                                key={loc.id}
                                href={`/?pin=${loc.id}`}
                                className="group flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950/90 p-3 transition-all hover:border-pink-500/40 hover:bg-zinc-900"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-bold text-white group-hover:text-pink-300">
                                    {loc.title}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-zinc-400">
                                    {loc.region} • Coords [{loc.coords[0]},{" "}
                                    {loc.coords[1]}]
                                  </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                                    ${loc.rewardValue.toLocaleString("en-US")}
                                  </span>
                                  <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-pink-400" />
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </section>

                    {/* Inject Non-Intrusive In-Article AdSlot after Section 2 */}
                    {index === 1 && <AdSlot variant="in-article" />}
                  </div>
                );
              })}
            </div>
          </article>

          {/* Right Sidebar: Interactive Map Pins & Related Guides */}
          <aside className="space-y-6">
            {/* Related Interactive Map Pins Box */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <MapPin className="h-4 w-4 text-pink-400" />
                <span>Featured Map Pins ({relatedPins.length})</span>
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Click any location below to pan &amp; zoom directly to its
                marker on the Leonida Loot Map:
              </p>

              <div className="mt-4 space-y-2.5">
                {relatedPins.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/?pin=${loc.id}`}
                    className="group block rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 transition-all hover:border-amber-500/40 hover:bg-zinc-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-zinc-100 group-hover:text-amber-300">
                        {loc.title}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-[11px] font-bold text-emerald-400">
                        <DollarSign className="h-3 w-3" />
                        {loc.rewardValue.toLocaleString("en-US")}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>
                        {loc.region} ([{loc.coords[0]}, {loc.coords[1]}])
                      </span>
                      <span className="font-semibold text-pink-400 group-hover:underline">
                        View Pin →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Affiliate Card */}
            <AffiliateCard />

            {/* Sidebar AdSlot */}
            <AdSlot variant="sidebar" />

            {/* More Strategy Guides */}
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                <span>More Leonida Strategy Guides</span>
              </h3>
              <div className="mt-3.5 space-y-3">
                {otherGuides.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/guides/${other.slug}`}
                    className="group block rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3 transition-colors hover:border-cyan-500/40"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      {other.heroBadge}
                    </span>
                    <p className="mt-1 text-xs font-bold text-zinc-200 group-hover:text-white">
                      {other.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
