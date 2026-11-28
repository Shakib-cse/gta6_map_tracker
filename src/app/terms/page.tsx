import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service & Unofficial Fan Tool Disclaimer",
  description:
    "Terms of Service, acceptable use policy, and intellectual property disclaimer for Leonida Loot Map.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-zinc-950 py-12 text-zinc-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-6 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400">
            <Scale className="h-4 w-4" />
            <span>Effective Date: November 21, 2026</span>
          </div>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl">
            Terms of Service &amp; Disclaimer
          </h1>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-zinc-300">
            <p>
              Welcome to <strong>Leonida Loot Map</strong>. By accessing or
              using this website, interactive map, checklist utilities, and
              strategy guides, you agree to be bound by these Terms of Service.
            </p>

            <section className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
              <h2 className="text-base font-bold text-amber-300">
                1. Non-Affiliation &amp; Trademark Disclaimer
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                <strong>Leonida Loot Map</strong> is an unofficial, independent,
                fan-created companion web application. This website is{" "}
                <strong>
                  NOT affiliated with, endorsed, sponsored, or specifically
                  approved by Rockstar Games, Take-Two Interactive Software,
                  Inc., or any of their subsidiaries or affiliates.
                </strong>{" "}
                <em>Grand Theft Auto</em>, <em>Grand Theft Auto VI</em>,{" "}
                <em>GTA 6</em>, <em>Vice City</em>, <em>State of Leonida</em>,
                and all associated logos, characters, vehicle names, and
                locations are registered trademarks and/or copyrights of
                Rockstar Games and Take-Two Interactive. All editorial strategy
                guides and coordinate diagrams are original community creations
                provided for educational and informational purposes under fair
                use principles.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                2. Use License &amp; Community Tools
              </h2>
              <p className="mt-2">
                Permission is granted to access and use Leonida Loot Map for
                personal, non-commercial gaming companion use. You may freely
                share deep links (<code className="text-pink-300">/?pin=&lt;id&gt;</code>)
                and export or import your own progress backup strings across
                devices. You may not scrape, mirror, or redistribute our
                compiled dataset or original strategy articles for commercial
                resale without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                3. User Submissions
              </h2>
              <p className="mt-2">
                When you submit new map coordinates, tactical tips, or
                corrections through our{" "}
                <strong>Submit a Leonida Loot Location</strong> modal or{" "}
                <Link
                  href="/contact"
                  className="text-pink-400 underline hover:text-pink-300"
                >
                  Contact Form
                </Link>
                , you grant Leonida Loot Map a non-exclusive, royalty-free
                license to verify, edit, and publish those coordinates and tips
                within the public community map dataset.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                4. Disclaimer of Warranties &amp; LocalStorage Data
              </h2>
              <p className="mt-2">
                This application is provided on an &quot;as is&quot; and &quot;as
                available&quot; basis. Because progress tracking relies on
                client-side <code className="text-zinc-200">localStorage</code>,
                clearing your browser cache or using private/incognito browsing
                windows may erase your saved pins unless you periodically copy a
                backup code using the <strong>Backup / Restore</strong> modal.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                5. Changes to Terms
              </h2>
              <p className="mt-2">
                We reserve the right to update or modify these Terms of Service
                at any time to reflect new game patches, map expansions, or
                regulatory requirements. Continued use of the site constitutes
                acceptance of the current Terms.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
