import type { LocationCategory } from "./locations";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  featuredPinIds?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: LocationCategory;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  heroBadge: string;
  keyTakeaways: string[];
  relatedPinIds: string[];
  sections: GuideSection[];
}

export const STRATEGY_GUIDES: GuideArticle[] = [
  {
    slug: "fastest-ways-to-make-money-gta-6",
    title:
      "Fastest Ways to Make Money in GTA 6: Chapter 1 Bankroll, BuckMe Bank & Duffel Bag Strategy",
    subtitle:
      "Master the early-game Leonida economy by combining zero-heat coastal cash stashes, Duffel Bag inventory optimization, and BuckMe Bank compounding protection.",
    excerpt:
      "Don't lose 15% of your pocket cash to Vice City patrol ambushes. Learn the optimal Chapter 1 route to bank $150,000+ using Duffel Bag loot runs, BuckMe Bank deposits, and regional Fences.",
    category: "cash",
    readTime: "8 min read",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-21",
    author: "Leonida Tactical Editorial Team",
    heroBadge: "Economy & Early Game Meta",
    keyTakeaways: [
      "Always deposit pocket cash into BuckMe Bank ATMs or via the verified BuckMe mobile terminal before starting high-risk gang raids—carrying raw bills risks a 15% penalty on Wasted or Busted states.",
      "Equip a Heavy Tactical Duffel Bag early so you can stack physical contraband bricks, uncut currency plates, and jewelry alongside standard pocket cash.",
      "Run the coastal triangle from the Leonida Keys up through Vice Beach before triggering 3-star wanted levels, netting over $80,000 in zero-combat startups.",
      "Sell region-specific contraband to matching specialty Fences (like the Keys Dockside Fence for marine salvage) to earn an automatic +15% payout bonus.",
    ],
    relatedPinIds: [
      "cash-keys-drug-package",
      "cash-lake-leonida-floatplane",
      "fence-keys-dockside",
      "fence-vice-pawn-dealer",
      "hideout-kingpin-bowling-alley",
    ],
    sections: [
      {
        heading: "1. Understanding the Chapter 1 Economy & Pocket Cash Risk",
        paragraphs: [
          "The underground economy of the State of Leonida operates on a strict two-tier currency system: raw unbanked pocket cash (plus physical contraband stored in your Duffel Bag) versus protected digital balances inside your BuckMe Bank account. In Chapter 1, many players make the costly mistake of chaining three or four street robberies together while holding $40,000+ in loose bills on their person.",
          "Whenever you are neutralized by rival syndicate enforcers or cornered by the Leonida Highway Patrol, emergency medical and bail deductions strip up to 15% of your unbanked pocket cash—and any unlaundered contraband inside an equipped Duffel Bag is confiscated outright. Protecting your liquidity is just as important as earning it.",
          "To prevent early-game setbacks, treat every loot excursion as a closed loop: scout a cluster of pins on the Leonida Loot Map, fill your Duffel Bag to capacity, liquidate physical goods at the nearest Fence, and immediately transfer your cash into a BuckMe Bank ATM.",
        ],
        bulletPoints: [
          "BuckMe Bank High-Yield Account: Keeping $50,000+ banked unlocks passive in-game daily yield ticks while keeping funds immune to police confiscation.",
          "ATM vs. Mobile Deposit: Standard street ATMs accept unlimited raw cash bundles, whereas the phone transfer cap is restricted until you upgrade your fake ID chip.",
          "Zero-Heat Threshold: Transactions under $15,000 at local ATMs never trigger financial audit flags or bounty hunters.",
        ],
        featuredPinIds: ["cash-ocean-drive-neon-vent", "fence-vice-pawn-dealer"],
      },
      {
        heading: "2. Duffel Bag Mechanics: Maximizing Every Loot Run",
        paragraphs: [
          "Unlike previous entries where money magically absorbed into a single HUD counter, GTA 6 places heavy tactical emphasis on physical inventory management. Standard pockets can only hold small cash bundles and sidearm ammo. To carry sealed yayo bricks, titanium courier briefcases, uncut currency plates, or high-end pawn jewelry, you must equip a Duffel Bag.",
          "While wearing a full Duffel Bag, your sprint stamina drains slightly faster and swimming speed is reduced by 12%, which makes planning your extraction vehicle essential. Always park a fast motorcycle, personal watercraft, or coupe within 50 meters of a stash house or sunken wreck before loading up.",
          "Furthermore, different loot classes occupy different slot weights. A titanium payroll briefcase from Lake Leonida takes two heavy slots, whereas loose cash bundles from Vice Beach lifeguard towers stack cleanly in your utility pouch without slowing you down.",
        ],
        bulletPoints: [
          "Light Canvas Bag (Starter): Holds up to 2 bricks or 1 heavy vault item plus $25,000 in loose stacks.",
          "Reinforced Tactical Duffel (Unlocked via Vice Pawn & Loot Dealer): Expands capacity to 4 heavy contraband bricks and reduces sprint speed penalty.",
          "Waterproof Dry-Bag Liner: Prevents submerged cash stashes in the Leonida Keys and Lake Leonida from suffering water-damage value decay.",
        ],
        featuredPinIds: [
          "cash-lake-leonida-floatplane",
          "cash-ambrosia-drainage-tunnel",
        ],
      },
      {
        heading: "3. The Optimal Zero-Combat Chapter 1 Starter Route ($89,000 in 20 Minutes)",
        paragraphs: [
          "Before spending money on heavy armor or rifle attachments, run our tested four-stop coastal sweep. None of these locations are actively guarded by syndicate gunmen if approached during off-peak hours, allowing a fresh Chapter 1 character to secure nearly $90,000 with zero ammunition spent.",
          "Start at the southern tip of the archipelago by picking up a personal watercraft and grabbing the Keys Hidden Drug Package wedged beneath the stilted signal shack pilings. Because it includes two sealed contraband bricks alongside $12,500 cash, take a 90-second boat ride northeast to the Keys Dockside Fence to offload the bricks for an instant +15% marine contraband bonus.",
          "From the Keys, ride the Overseas Highway north into Vice Beach. Collect the Ocean Drive Rooftop HVAC Stash behind the pink neon transformer and the Beachfront Stash under Lifeguard Tower #14. Finally, head inland to Lake Leonida's eastern cove and dive down 15 feet to recover the Crashed Floatplane Titanium Briefcase for another $16,000.",
        ],
        featuredPinIds: [
          "cash-keys-drug-package",
          "fence-keys-dockside",
          "cash-beachfront-stash",
          "cash-lake-leonida-floatplane",
        ],
      },
      {
        heading: "4. Scaling Up: Transitioning from Stashes to Waink Exports & Raid Vaults",
        paragraphs: [
          "Once your BuckMe Bank balance crosses $75,000, reinvest $12,000 into a Suppressed Pistol, a Lockpick Kit, and an Immobilizer Bypass Module from a trusted underground Fence. These three tools unlock the two highest-earning mid-game pillars in Leonida: raiding Gang Hideouts and boosting Waink App exotic cars.",
          "A single scratch-free delivery of the Grotti Cheetah Classic GT from Starfish Island Driveway pays $55,000, while a stealth breach of the Kingpin Bowling Alley in midtown Vice City yields $28,500 plus a free Suppressed Tactical SMG. Track your progress using our interactive checkboxes so you never waste fuel revisiting an already-cleared vault.",
        ],
        featuredPinIds: [
          "car-starfish-island-driveway",
          "hideout-kingpin-bowling-alley",
        ],
      },
    ],
  },
  {
    slug: "gta-6-hidden-cash-locations-leonida-keys",
    title:
      "GTA 6 Hidden Cash & Smuggler Package Locations: Leonida Keys & Coastal Reef Guide",
    subtitle:
      "Every sunken cartel drop, stilted shack pelican case, and coastal pier crate across the Leonida Keys, Grassrivers, and Port Gellhorn.",
    excerpt:
      "The southern archipelago of Leonida is packed with abandoned smuggling drops and submerged briefcases. Use this complete coordinate walkthrough to sweep every hidden cash stash.",
    category: "cash",
    readTime: "7 min read",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-21",
    author: "Leonida Tactical Editorial Team",
    heroBadge: "Collectibles & Stash Walkthrough",
    keyTakeaways: [
      "Use a shallow-draft jet ski or airboat rather than a deep-hull cruiser when navigating the Leonida Keys sandbars and Grassrivers mangrove channels.",
      "Daylight hours between 10:00 and 15:00 offer the clearest water visibility for spotting yellow pelican cases and submerged floatplane fuselages.",
      "Always pair Keys stash pickups with an immediate visit to Mateo at the Keys Dockside Fence (`/?pin=fence-keys-dockside`) to cash in contraband bricks before returning to the mainland.",
      "Shoot elevated pier pulley chains from a distance to drop suspended smuggler crates without climbing exposed scaffolding.",
    ],
    relatedPinIds: [
      "cash-keys-drug-package",
      "cash-abandoned-pier-crate",
      "cash-grassrivers-airboat-cache",
      "cash-beachfront-stash",
      "fence-keys-dockside",
    ],
    sections: [
      {
        heading: "1. Why the Leonida Keys Are the Best Smuggler Hunting Grounds",
        paragraphs: [
          "Stretching southwest from the mainland tip below Grassrivers, the Leonida Keys archipelago acts as the primary maritime funnel for contraband entering Vice City. Because Coast Guard cutters and police boats patrol the main Overseas Highway bridge channels, cartel couriers frequently stash waterproof drop cases under stilted fishing shacks, reef markers, and mangrove sandbars.",
          "For solo players, this makes the southern coast a goldmine. Unlike downtown Vice City where gunfire draws immediate police cruisers, the isolated channels of the Keys let you pry open lockboxes and cut smuggler mooring lines in complete peace.",
          "Even better, the Keys house their own dedicated black-market buyer—the Keys Dockside Fence at `[145, 375]`—meaning you never have to transport hot contraband across the guarded northern highway bridge checkpoints.",
        ],
        featuredPinIds: ["cash-keys-drug-package", "fence-keys-dockside"],
      },
      {
        heading: "2. Southern Archipelago & Stilted Shack Pickups",
        paragraphs: [
          "Your primary target in the lower Keys is the Keys Hidden Drug Package (`[125, 285]`). Look for a weathered wooden signal shack standing on barnacle-covered pilings about 200 meters south of the main island chain. Circle to the southern piling cluster on a personal watercraft so your hull stays hidden from passing charter boats.",
          "Dive just below the waterline to find a bright yellow waterproof pelican case lashed to the center crossbeam with steel cable. Use your combat knife or bolt cutters to sever the tether. Inside you'll recover $12,500 in vacuum-sealed bills plus two pure contraband bricks.",
          "Immediately throttle northeast to coordinate `[145, 375]` where the Keys Dockside Fence barge is moored. Offloading the two bricks there grants a +15% maritime bonus and clears your Duffel Bag for mainland pickups.",
        ],
        bulletPoints: [
          "Coordinates: [125, 285] — Southern Leonida Keys Reef Channel.",
          "Required Gear: Duffel Bag (for the 2x bonus bricks) + Knife or Bolt Cutters.",
          "Nearest Extraction / Buyer: Keys Dockside Fence at [145, 375].",
        ],
        featuredPinIds: ["cash-keys-drug-package", "fence-keys-dockside"],
      },
      {
        heading: "3. Grassrivers Bayou & West Coast Pier Stashes",
        paragraphs: [
          "After clearing the Keys, swing north into the brackish wetlands of Grassrivers. At coordinate `[330, 465]`, an overturned aluminum airboat lies tangled in ancient cypress roots. Predators patrol the mudbank here, so perform a quick 360-degree scan for alligators before hopping onto the exposed propeller cage. Pick the rusted steel lockbox bolted to the hull to claim $11,000 in unmarked bills.",
          "Continuing up the western Gulf coastline toward Port Gellhorn brings you to the Abandoned Pier Crate at `[515, 195]`. The outer 30 meters of the old coal pier have collapsed into the surf, leaving a smuggler crate dangling from a corroded chain pulley underneath the end pilings.",
          "Instead of platforming across rotten planks, stand on the south sandbar and fire a single pistol round into the rusted chain link holding the pulley. The crate drops onto the wet sand, rewarding $9,000 and a high-capacity Micro SMG Drum Magazine.",
        ],
        featuredPinIds: [
          "cash-grassrivers-airboat-cache",
          "cash-abandoned-pier-crate",
        ],
      },
      {
        heading: "4. Vice Beach & Inland High-Altitude Cash Drops",
        paragraphs: [
          "To complete all 8 Hidden Cash & Drug Packages on the Leonida Loot Map, sweep the eastern Atlantic barrier island and northern hills. On Vice Beach, hit the Ocean Drive Rooftop HVAC Stash (`[410, 822]`) for $8,500 and a Fake ID Chip, then ride north along the boardwalk to Lifeguard Tower #14 (`[615, 818]`) for the $7,500 Beachfront Stash.",
          "Finally, travel inland to collect the Crashed Floatplane Titanium Briefcase in Lake Leonida (`[635, 545]`, $16,000), the Ambrosia Storm Drain Heist Bag (`[755, 645]`, $14,000), and the Derelict Cropduster Hangar Safe in Kelly County (`[860, 485]`, $10,500). Collecting all eight stashes injects $89,000 directly into your bankroll.",
        ],
        featuredPinIds: [
          "cash-ocean-drive-neon-vent",
          "cash-beachfront-stash",
          "cash-ambrosia-drainage-tunnel",
          "cash-kelly-airstrip-fuel-stash",
        ],
      },
    ],
  },
  {
    slug: "gta-6-gang-hideouts-raid-guide",
    title:
      "GTA 6 Gang Hideouts & Illegal Operations Raid Guide: Stealth Breaches & Vault Rewards",
    subtitle:
      "Tactical floorplans, alarm breaker locations, and weapon crate unlocks for all 7 Gang Hideouts across Leonida.",
    excerpt:
      "Clearing all 7 Gang Hideouts in GTA 6 nets over $197,500 in cash plus military-grade weapons like the Heavy Rifle, Combat Shotgun, and Suppressed Tactical SMG.",
    category: "hideout",
    readTime: "9 min read",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-21",
    author: "Leonida Tactical Editorial Team",
    heroBadge: "Combat & Stronghold Raids",
    keyTakeaways: [
      "Every Gang Hideout has an external alarm siren or breaker panel—disabling it before your first loud gunshot prevents two waves of armored SUV reinforcements.",
      "Hideout vaults contain both raw cash and unique weapon crates (such as the Heavy Rifle at Kingfishers Fishing Shacks and the Suppressed SMG at Kingpin Bowling Alley).",
      "Bring at least one Thermite Charge or advanced Lockpick Kit; reinforced syndicate office safes cannot be opened with standard gunfire.",
      "Use environmental hazards like suspended gantry loads, red marine fuel drums, and scrapyard magnet cranes to wipe out heavily armored enforcers instantly.",
    ],
    relatedPinIds: [
      "hideout-kingfishers-shacks",
      "hideout-kingpin-bowling-alley",
      "hideout-port-gellhorn-warehouse",
      "hideout-kelly-scrapyard-bunker",
      "fence-grassrivers-stilt-safehouse",
    ],
    sections: [
      {
        heading: "1. Pre-Raid Loadout & The Alarm Breaker Rule",
        paragraphs: [
          "Gang Hideouts & Illegal Ops represent the most lucrative combat encounters on the Leonida map, paying between $22,000 and $35,000 per clear alongside permanent high-tier firearm unlocks. However, charging through the front gate with an unsuppressed weapon is a recipe for disaster.",
          "Every syndicate stronghold features a two-stage alert system. When guards spot you or hear unsuppressed gunfire, a designated runner sprints toward a red wall-mounted siren box. If that alarm triggers, two things happen: the back-office safe engages a 90-second electromagnetic time lock, and heavily armed gang interceptors spawn on the nearest road.",
          "Your first priority at any hideout is reconnaissance. Circle the perimeter, tag rooftop lookouts, trace the yellow conduit wire leading to the exterior breaker panel, and cut the power before firing a single shot.",
        ],
        bulletPoints: [
          "Essential Loadout: Suppressed Pistol or Marksman Rifle, Heavy Body Armor, Tactical Duffel Bag, and Lockpick/Thermite.",
          "Stealth Bonus: Cracking a hideout vault without triggering the reinforcement siren increases cash bundle yields by 20%.",
          "Cooldown Safehouses: Always plot your post-raid route to the nearest Fence or Safehouse before initiating combat.",
        ],
        featuredPinIds: [
          "hideout-little-haiti-print-shop",
          "fence-vice-pawn-dealer",
        ],
      },
      {
        heading: "2. Grassrivers & Southern Raids: Kingfishers Shacks & Blackfin Marina",
        paragraphs: [
          "Located at `[295, 360]` deep inside the Grassrivers wetlands, the Kingfishers Fishing Shacks are controlled by bayou gunrunners. Wooden catwalks connect six stilted shacks above alligator-infested waters. Start by neutralizing the sniper perched on the rusted water tower from the tree line. Move silently along the left boat dock to claim the Heavy Rifle from the open military crate before breaching the central counting shack for $22,000.",
          "Further south in the Leonida Keys, Blackfin Marina Smuggler Slip (`[155, 415]`) guards a high-speed cigarette boat dry-dock. Instead of fighting door-to-door inside the cramped boathouse, aim a single shot at the red marine fuel drums stacked beside the hoist winch. The chain explosion clears the main unloading crew and leaves the $24,000 safe and Speedboat Keycard wide open for extraction.",
        ],
        featuredPinIds: [
          "hideout-kingfishers-shacks",
          "hideout-keys-marina-chop-dock",
          "fence-grassrivers-stilt-safehouse",
        ],
      },
      {
        heading: "3. Urban Vice City Strongholds: Kingpin Bowling Alley & Solis Print Works",
        paragraphs: [
          "In midtown Vice City, the neon-lit Kingpin Bowling Alley (`[540, 675]`) hides a syndicate counting room behind its pin-setter machinery. Skip the crowded front lounge entirely. Slip down the rear service alley, pick the maintenance door behind Lane 12, and silently drop the two mechanics. Head up the concrete stairs to the glass-walled manager's office covering the lanes to secure $28,500 and the Suppressed Tactical SMG.",
          "A few blocks south at `[465, 655]`, Solis Counterfeit Print Works churns out polymer bills behind boarded-up windows. Climb the adjacent scaffolding to snip the rooftop siren box first, then drop through the ventilation skylight onto the second-floor catwalk. Clear the floor guards from above and grab both the $26,000 cash payout and the Uncut Currency Plates—which can be sold three blocks away at the Vice Pawn & Loot Dealer (`[510, 705]`).",
        ],
        featuredPinIds: [
          "hideout-kingpin-bowling-alley",
          "hideout-little-haiti-print-shop",
          "fence-vice-pawn-dealer",
        ],
      },
      {
        heading: "4. Heavy Industrial Operations: Port Gellhorn, Lake Leonida & Kelly County",
        paragraphs: [
          "The three highest-paying raids require heavier firepower. At the Port Gellhorn Warehouse (`[585, 225]`, $32,000 + Combat Shotgun), ascend the exterior orange container crane to enter via the roof catwalks, preventing shotgun enforcers from flanking you in the container maze. Offload your haul immediately afterward at the nearby Back-Alley Buyer (`[560, 275]`).",
          "On Lake Leonida, the Anchored Dredge Barge Lab (`[665, 425]`, $30,000 + 3x Thermite Charges) requires a long-range rifle clear from the western shore bluff before boarding by jet ski. Finally, save those Thermite Charges for the Ironjaw Auto Crusher Compound in Kelly County (`[835, 335]`). Use the central crane booth to drop a crushed sedan onto the bunker turret, melt the subterranean vault door with thermite, and walk away with $35,000 and an LMG.",
        ],
        featuredPinIds: [
          "hideout-port-gellhorn-warehouse",
          "hideout-lake-leonida-meth-barge",
          "hideout-kelly-scrapyard-bunker",
          "fence-back-alley-buyer",
        ],
      },
    ],
  },
  {
    slug: "waink-app-exotic-car-theft-guide",
    title:
      "Waink App Exotic Car Theft Guide: All 6 Hypercar Spawn Locations & Zero-Scratch Delivery Tips",
    subtitle:
      "How to locate, bypass immobilizers, and export Leonida's rarest hypercars for $264,000+ in Waink App commissions.",
    excerpt:
      "From the Starfish Island Grotti Cheetah Classic GT to the Vice Beach Pegassi Torero XO, learn how to boost every Waink App exotic target without triggering satellite police trackers.",
    category: "car",
    readTime: "7 min read",
    publishedAt: "2026-11-19",
    updatedAt: "2026-11-21",
    author: "Leonida Tactical Editorial Team",
    heroBadge: "Vehicle Boosting & Waink Exports",
    keyTakeaways: [
      "All 6 Waink App exotic targets combine for $264,000 in base export commissions, making vehicle boosting the single highest per-item payout activity on the map.",
      "Never smash a hypercar window—shattering the glass immediately triggers an audible alarm and deducts $4,500 from your pristine delivery bonus.",
      "Install an Immobilizer Bypass Module within 15 seconds of starting a modern exotic car to scramble the factory GPS tracker before police dispatch locks onto your route.",
      "Use highway causeways rather than tight downtown Vice City avenues during delivery to avoid unpredictable civilian lane-change collisions.",
    ],
    relatedPinIds: [
      "car-starfish-island-driveway",
      "car-vice-beach-hotel-parking",
      "car-ocean-drive-exotic-spawn",
      "car-port-gellhorn-impound-bay",
      "fence-back-alley-buyer",
    ],
    sections: [
      {
        heading: "1. How the Underground Waink Export Network Operates",
        paragraphs: [
          "In GTA 6, stealing a random sports car off the street and driving into a standard paint shop won't make you rich—modern vehicles are equipped with encrypted VIN transponders and satellite tracking. To turn grand theft auto into a serious payday, you use the encrypted Waink App export board.",
          "High-net-worth buyers across overseas shipping hubs post bounties for specific luxury and exotic specs parked around Leonida. Because these buyers demand showroom condition, your payout scales dynamically with vehicle health. Delivering a car at 100% condition awards the full listed bounty plus a Pristine Spec bonus, while scraped bumpers, bullet holes, or shattered windshields can slash your commission by up to 35%.",
        ],
        bulletPoints: [
          "Signal Relay Cloner: Lets you clone proximity key fobs from valets or mansion tables without touching the door lock.",
          "Immobilizer Bypass Module: Plugs into the OBD port under the steering column to disable satellite police pinging.",
          "Nighttime Window (22:00–04:00): Decreases highway traffic density by 40%, making scratch-free deliveries drastically easier.",
        ],
        featuredPinIds: [
          "car-vice-beach-hotel-parking",
          "car-ocean-drive-exotic-spawn",
        ],
      },
      {
        heading: "2. Starfish Island & Vice Beach Trophy Spawns ($138,000 Total)",
        paragraphs: [
          "The highest-value target on the entire map sits on Starfish Island Driveway (`[495, 758]`): a collector-spec Grotti Cheetah Classic GT worth $55,000. Rather than driving through the heavily surveilled main island security gate, pilot a small rubber dinghy to the northern seawall of Villa Mendoza. Hop the low coral wall, hack the gate keypad from the inside, and cruise east toward the Vice Beach bridge before estate security realizes the garage is empty.",
          "Over on the Vice Beach barrier island, two prime targets sit just blocks apart. At Vice Beach Hotel Parking (`[555, 812]`), a custom Pegassi Torero XO ($45,000) rests on the VIP valet podium. Slip behind the luggage cart to lift the key fob from the valet attendant's clipboard for a zero-alarm departure. Further south at Ocean Drive Exotic Spawn (`[455, 825]`), boost the drop-top Pfister Comet S2 Cabrio ($38,000) outside the Eclipse Lounge after 23:00 and sprint straight onto the causeway.",
        ],
        featuredPinIds: [
          "car-starfish-island-driveway",
          "car-vice-beach-hotel-parking",
          "car-ocean-drive-exotic-spawn",
        ],
      },
      {
        heading: "3. Port Gellhorn Customs, Ambrosia Country Club & Leonida Keys Targets",
        paragraphs: [
          "On the west coast, the Port Customs Seized Container Bay (`[635, 255]`) holds an imported Truffade Nero Custom ($48,000) awaiting federal auction inside an open-sided shipping container. Do not exit through the guarded port tollbooth—cut the chain-link perimeter fence on the northeast corner and drive smoothly along the dry gravel rail bed until you reach the highway.",
          "In the affluent northern district of Ambrosia Hills, infiltrate the Ambrosia Country Club Paddock (`[730, 710]`) wearing clean smart-casual clothing to blend in with members and claim the matte-black Benefactor Schlagen GT ($42,000). Finally, head south to the Sunset Key Resort Marina Lot (`[185, 525]`) in the Leonida Keys to recover the armored Enus Paragon R ($36,000) parked beside the private yacht slips.",
        ],
        featuredPinIds: [
          "car-port-gellhorn-impound-bay",
          "car-ambrosia-country-club-valet",
          "car-keys-resort-helipad-coupe",
        ],
      },
      {
        heading: "4. Evading Interceptors & Liquidating Hot Plates",
        paragraphs: [
          "If an immobilizer hack fails and a 2-star wanted level triggers while you are behind the wheel of a Waink target, never engage in drive-by shootouts—return fire from police cruisers will riddle the car's bodywork and destroy your commission. Instead, use pure top-speed highway runs or duck into covered parking garages to break helicopter line-of-sight.",
          "After completing an export delivery, take any stripped license plates and transponder modules to the Back-Alley Buyer & Chop Broker in Port Gellhorn (`[560, 275]`) for an extra $5,000 bonus.",
        ],
        featuredPinIds: ["fence-back-alley-buyer", "fence-vice-pawn-dealer"],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return STRATEGY_GUIDES.find((guide) => guide.slug === slug);
}
