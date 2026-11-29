"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Map,
  BookOpen,
  DollarSign,
  Crosshair,
  Car,
  ShieldAlert,
  Menu,
  X,
  Info,
  Mail,
} from "lucide-react";

const NAV_LINKS = [
  {
    href: "/",
    label: "Interactive Map",
    icon: Map,
    accent: "hover:text-pink-400",
  },
  {
    href: "/locations/cash",
    label: "Hidden Cash",
    icon: DollarSign,
    accent: "hover:text-amber-400",
  },
  {
    href: "/locations/hideout",
    label: "Gang Hideouts",
    icon: Crosshair,
    accent: "hover:text-red-400",
  },
  {
    href: "/locations/car",
    label: "Exotic Cars",
    icon: Car,
    accent: "hover:text-blue-400",
  },
  {
    href: "/locations/fence",
    label: "Fences & Safehouses",
    icon: ShieldAlert,
    accent: "hover:text-purple-400",
  },
  {
    href: "/guides",
    label: "Money Guides",
    icon: BookOpen,
    accent: "hover:text-cyan-400",
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-14 w-full border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1920px] items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-pink-500/40 bg-gradient-to-br from-pink-500/20 via-amber-500/15 to-cyan-500/20 shadow-[0_0_15px_rgba(236,72,153,0.25)] transition-transform group-hover:scale-105">
            <Map className="h-4 w-4 text-pink-400" />
          </div>
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-1.5">
              <span className="truncate bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text text-sm font-black uppercase tracking-wider text-transparent sm:text-base">
                Leonida Loot Map
              </span>
              <span className="hidden rounded border border-pink-500/30 bg-pink-500/10 px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-widest text-pink-300 sm:inline-block">
                GTA 6 Tracker
              </span>
            </div>
            <span className="truncate text-[10px] font-medium tracking-wide text-zinc-400">
              Vice City &amp; State of Leonida Interactive Atlas
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-zinc-900 ${item.accent}`}
              >
                <Icon className="h-3.5 w-3.5 opacity-80" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Quick Links */}
        <div className="hidden items-center gap-2 sm:flex">
          <Link
            href="/about"
            className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <Info className="h-3.5 w-3.5 text-cyan-400" />
            <span>About</span>
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-1 rounded-lg border border-pink-500/30 bg-pink-500/10 px-2.5 py-1.5 text-xs font-semibold text-pink-300 transition-colors hover:bg-pink-500/20"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="relative z-50 border-b border-zinc-800 bg-zinc-950/98 px-4 py-3.5 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl border border-zinc-800/60 bg-zinc-900/60 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 active:bg-zinc-800"
                >
                  <Icon className="h-4 w-4 shrink-0 text-pink-400" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-800/80 pt-3 text-xs text-zinc-300">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-medium hover:text-white"
            >
              <Info className="h-3.5 w-3.5 text-cyan-400" />
              <span>About</span>
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 rounded-lg border border-pink-500/30 bg-pink-500/10 px-3 py-1.5 font-semibold text-pink-300 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </Link>
            <Link
              href="/privacy-policy"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
