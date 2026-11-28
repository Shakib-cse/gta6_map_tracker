import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, ShieldAlert, Clock } from "lucide-react";
import ContactForm from "@/components/layout/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Submit Map Corrections, Feedback & Support",
  description:
    "Get in touch with the Leonida Loot Map editorial and cartography team to submit new GTA 6 stash coordinates, report bugs, or inquire about advertising.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-950 py-12 text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Info Panel */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-pink-300">
                Support Desk
              </span>
              <h1 className="mt-3 text-2xl font-black text-white">
                Contact Our Cartography Team
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Have a verified coordinate correction, a newly discovered
                Leonida Keys stash, or a question about our tool? Send us a
                direct message or reach out via email.
              </p>

              <div className="mt-6 space-y-4 border-t border-zinc-800 pt-5 text-xs">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-bold text-zinc-200">
                      Editorial &amp; Support Email
                    </p>
                    <a
                      href="mailto:support@leonidalootmap.com"
                      className="text-amber-300 hover:underline"
                    >
                      support@leonidalootmap.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <p className="font-bold text-zinc-200">
                      Fast Coordinate Submissions
                    </p>
                    <p className="text-zinc-400">
                      Append{" "}
                      <Link
                        href="/?dev=true"
                        className="font-mono text-cyan-300 hover:underline"
                      >
                        /?dev=true
                      </Link>{" "}
                      to the map URL to click and copy exact{" "}
                      <code className="text-zinc-300">[y, x]</code> pins.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-bold text-zinc-200">Response Window</p>
                    <p className="text-zinc-400">
                      Typically within 24–48 business hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
                  <div>
                    <p className="font-bold text-zinc-200">
                      Legal &amp; Privacy Inquiries
                    </p>
                    <p className="text-zinc-400">
                      Review our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-zinc-200 underline hover:text-white"
                      >
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/terms"
                        className="text-zinc-200 underline hover:text-white"
                      >
                        Terms of Service
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-6 sm:p-8 lg:col-span-2">
            <h2 className="text-lg font-bold text-white">
              Send a Direct Message
            </h2>
            <p className="mt-1 mb-6 text-xs text-zinc-400">
              Fields marked with an asterisk (*) are required.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
