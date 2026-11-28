import { ExternalLink, Gamepad2, Sparkles } from "lucide-react";

interface AffiliateOffer {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
}

const DEFAULT_OFFERS: AffiliateOffer[] = [
  {
    id: "psn-card",
    title: "PlayStation Store Digital Gift Cards",
    subtitle: "Instant code delivery for GTA 6 pre-loads & Shark/Vice Packs",
    badge: "PS5 / PS5 Pro",
    href:
      process.env.NEXT_PUBLIC_AFFILIATE_PSN_URL ||
      "https://www.amazon.com/s?k=playstation+store+gift+card",
  },
  {
    id: "xbox-card",
    title: "Xbox Series X|S Digital Gift Cards",
    subtitle: "Official Microsoft Store balance & Game Pass Ultimate codes",
    badge: "Xbox Series X|S",
    href:
      process.env.NEXT_PUBLIC_AFFILIATE_XBOX_URL ||
      "https://www.amazon.com/s?k=xbox+gift+card+digital+code",
  },
  {
    id: "headset-gear",
    title: "Pro Wireless 3D Audio Gaming Headsets",
    subtitle: "Hear footsteps & police choppers across Vice City streets",
    badge: "Tactical Audio",
    href:
      process.env.NEXT_PUBLIC_AFFILIATE_GEAR_URL ||
      "https://www.amazon.com/s?k=wireless+gaming+headset+ps5+xbox",
  },
];

interface AffiliateCardProps {
  compact?: boolean;
  className?: string;
}

export default function AffiliateCard({
  compact = false,
  className = "",
}: AffiliateCardProps) {
  const displayedOffers = compact ? DEFAULT_OFFERS.slice(0, 2) : DEFAULT_OFFERS;

  return (
    <div
      className={`rounded-xl border border-amber-500/20 bg-gradient-to-br from-zinc-900/95 via-zinc-900/80 to-pink-950/20 p-3.5 shadow-lg ${className}`}
    >
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
            <Gamepad2 className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="text-xs font-bold tracking-tight text-zinc-100">
              Need PSN or Xbox Gift Cards?
            </h3>
            <p className="text-[10px] text-zinc-400">
              Gear up for Vice City &amp; Leonida
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
          <Sparkles className="h-2.5 w-2.5 text-amber-400" />
          Partner
        </span>
      </div>

      <div className="space-y-2">
        {displayedOffers.map((offer) => (
          <a
            key={offer.id}
            href={offer.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="group flex items-center justify-between gap-2 rounded-lg border border-zinc-800/90 bg-zinc-950/60 px-2.5 py-2 transition-all hover:border-amber-500/40 hover:bg-zinc-900"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-amber-500/15 px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                  {offer.badge}
                </span>
                <p className="truncate text-xs font-semibold text-zinc-200 group-hover:text-amber-300">
                  {offer.title}
                </p>
              </div>
              <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                {offer.subtitle}
              </p>
            </div>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-400" />
          </a>
        ))}
      </div>

      <p className="mt-2 text-[10px] leading-tight text-zinc-500">
        Affiliate disclosure: Qualifying purchases may earn a small commission at
        zero extra cost to you, keeping this map 100% free.
      </p>
    </div>
  );
}
