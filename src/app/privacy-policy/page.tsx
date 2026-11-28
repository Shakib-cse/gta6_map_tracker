import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Google AdSense, Cookies & LocalStorage Disclosure",
  description:
    "Privacy Policy for Leonida Loot Map detailing how we handle browser localStorage progress tracking, cookies, Google AdSense advertising, and affiliate links.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-zinc-950 py-12 text-zinc-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-6 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Last Updated: November 21, 2026</span>
          </div>

          <h1 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-zinc-300">
            <p>
              At <strong>Leonida Loot Map</strong>, accessible from our web
              application, protecting the privacy of our visitors is one of our
              highest priorities. This Privacy Policy document outlines the
              types of information that are stored or collected when you use our
              interactive map and how that information is used.
            </p>

            <section>
              <h2 className="text-lg font-bold text-white">
                1. Client-Side Progress Storage (Browser localStorage)
              </h2>
              <p className="mt-2">
                Leonida Loot Map does not require user registration or account
                creation. Your interactive map progress—including collected pin
                IDs, active category filters, and preference switches—is stored
                exclusively on your own device using your browser&apos;s built-in{" "}
                <code className="text-amber-300">window.localStorage</code> API
                under the key{" "}
                <code className="text-cyan-300">leonida-loot-tracker-v1</code>.
              </p>
              <p className="mt-2">
                This data never leaves your browser unless you voluntarily use
                the <strong>Backup / Restore</strong> feature to copy a Base64
                or JSON string to your clipboard. You can clear this data at any
                time by clicking the <strong>Reset Progress</strong> button in
                the map sidebar or clearing your browser&apos;s site data.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                2. Google AdSense &amp; DoubleClick DART Cookie Disclosure
              </h2>
              <p className="mt-2">
                We may use <strong>Google AdSense</strong> and third-party
                advertising partners to serve advertisements when you visit our
                web application.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-zinc-300 sm:text-sm">
                <li>
                  Third-party vendors, including Google, use cookies to serve
                  ads based on a user&apos;s prior visits to this website or
                  other websites on the internet.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its
                  partners to serve ads to our users based on their visit to
                  Leonida Loot Map and/or other sites on the Internet.
                </li>
                <li>
                  Users may opt out of personalized advertising by visiting{" "}
                  <a
                    href="https://www.google.com/settings/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 underline hover:text-amber-200"
                  >
                    Google Ads Settings
                  </a>{" "}
                  or by visiting{" "}
                  <a
                    href="https://www.aboutads.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 underline hover:text-amber-200"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                3. Log Files &amp; Basic Analytics
              </h2>
              <p className="mt-2">
                Like standard web hosting providers (such as Vercel and
                Cloudflare), our servers automatically log non-identifying
                technical metadata when pages are requested. This includes
                Internet Protocol (IP) addresses, browser type, Internet Service
                Provider (ISP), date and time stamps, referring/exit pages, and
                anonymized click counts. This information is used solely to
                maintain application security, prevent DDoS abuse, and optimize
                page rendering performance.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                4. Affiliate Links &amp; Sponsored Recommendations
              </h2>
              <p className="mt-2">
                Leonida Loot Map participates in affiliate marketing programs
                (such as gaming gift card and hardware partner programs). Outbound
                affiliate links are clearly marked with{" "}
                <code className="text-zinc-200">
                  rel=&quot;sponsored noopener noreferrer&quot;
                </code>
                . If you click an affiliate link and complete a purchase, we may
                earn a small referral commission at zero additional cost to you.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                5. GDPR &amp; CCPA Privacy Rights
              </h2>
              <p className="mt-2">
                Depending on your jurisdiction (including the European Economic
                Area under GDPR and California under CCPA/CPRA), you have the
                right to request information regarding data collection, opt out
                of personalized ad cookies, and request deletion of any personal
                correspondence sent to our support desk.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white">
                6. Contact Information
              </h2>
              <p className="mt-2">
                If you have questions or require additional information about
                our Privacy Policy, please contact us via our{" "}
                <Link
                  href="/contact"
                  className="text-pink-400 underline hover:text-pink-300"
                >
                  Contact Page
                </Link>{" "}
                or email{" "}
                <a
                  href="mailto:support@leonidalootmap.com"
                  className="text-amber-300 underline"
                >
                  support@leonidalootmap.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
