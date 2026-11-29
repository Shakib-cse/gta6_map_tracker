import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://leonidalootmap.com";

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Leonida Loot Map | GTA 6 Interactive Map & Collectible Tracker",
    template: "%s | Leonida Loot Map | GTA 6 Interactive Map",
  },
  description:
    "Interactive GTA 6 Leonida & Vice City loot map and collectible tracker. Find all 25 high-value Hidden Cash & Drug Packages, Gang Hideouts, Waink Exotic Cars, and Black Market Fences with instant localStorage progress sync.",
  keywords: [
    "GTA 6 interactive map",
    "Leonida loot tracker",
    "Vice City collectibles",
    "Leonida loot map",
    "GTA 6 Vice City map",
    "GTA 6 hidden cash locations",
    "GTA 6 gang hideouts",
    "Waink app exotic cars GTA 6",
    "Leonida Keys drug packages",
    "GTA 6 fences and safehouses",
    "BuckMe Bank money guide GTA 6",
  ],
  authors: [{ name: "Leonida Loot Map Editorial Team" }],
  creator: "Leonida Loot Map",
  publisher: "Leonida Loot Map",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Leonida Loot Map | GTA 6 Interactive Map & Collectible Tracker",
    title: "Leonida Loot Map | GTA 6 Interactive Map & Collectible Tracker",
    description:
      "Track Hidden Cash, Gang Hideout Vaults, Waink Exotic Car Spawns, and Fences across Vice City, Leonida Keys, and Grassrivers with instant localStorage progress sync.",
    images: [
      {
        url: "/images/leonida-map.jpg",
        width: 1200,
        height: 630,
        alt: "Leonida Loot Map | GTA 6 Interactive Map & Collectible Tracker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leonida Loot Map | GTA 6 Interactive Map & Collectible Tracker",
    description:
      "Interactive GTA 6 map & checklist for Hidden Cash, Gang Hideouts, Exotic Cars & Fences across the State of Leonida.",
    images: ["/images/leonida-map.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark h-full antialiased"
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-zinc-950 text-zinc-100 selection:bg-pink-500/30 selection:text-pink-200"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
