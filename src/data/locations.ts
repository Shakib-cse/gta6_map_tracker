export type LocationCategory = "cash" | "hideout" | "car" | "fence";

export type LeonidaRegion =
  | "Vice City"
  | "Vice Beach"
  | "Starfish Island"
  | "Leonida Keys"
  | "Grassrivers"
  | "Port Gellhorn"
  | "Lake Leonida"
  | "Kelly County"
  | "Ambrosia Hills";

export interface LootLocation {
  id: string;
  slug: string;
  title: string;
  category: LocationCategory;
  region: LeonidaRegion;
  rewardLabel: string;
  reward?: string;
  rewardValue: number;
  image?: string;
  description: string;
  tip: string;
  coords: [number, number]; // [y, x] in L.CRS.Simple [[0, 0], [1000, 1000]]
}

export interface CategoryMeta {
  id: LocationCategory;
  label: string;
  shortLabel: string;
  color: string;
  tailwindText: string;
  tailwindBg: string;
  tailwindBorder: string;
  badgeClasses: string;
  seoTitle: string;
  seoDescription: string;
  heroSubtitle: string;
  editorialIntro: string;
  tacticalOverview: string[];
}

export const MAP_BOUNDS: [[number, number], [number, number]] = [
  [0, 0],
  [1000, 1000],
];

export const CATEGORY_METADATA: Record<LocationCategory, CategoryMeta> = {
  cash: {
    id: "cash",
    label: "Hidden Cash & Drug Packages",
    shortLabel: "Cash & Stashes",
    color: "#eab308",
    tailwindText: "text-amber-400",
    tailwindBg: "bg-amber-500",
    tailwindBorder: "border-amber-500/40",
    badgeClasses:
      "bg-amber-500/15 text-amber-300 border border-amber-500/30",
    seoTitle: "GTA 6 Hidden Cash & Drug Package Locations in Leonida",
    seoDescription:
      "Complete interactive directory of all Hidden Cash Briefcases, Cartel Drug Packages, and submerged smuggler stashes across Vice City, Leonida Keys, and Grassrivers.",
    heroSubtitle:
      "Zero-heat cartel drop crates, submerged reef briefcases, and offshore smuggling stashes ready for early-game collection.",
    editorialIntro:
      "Hidden Cash & Drug Packages are the fastest zero-risk way to build your Chapter 1 bankroll in GTA 6. Scattered along the Leonida Keys smuggling routes, abandoned Vice Beach piers, and Grassrivers airboat docks, these stashes require no combat and can be deposited immediately into a BuckMe Bank ATM or moved through a local dockside fence.",
    tacticalOverview: [
      "Equip a Duffel Bag before scavenging multi-brick cartel drops so you can carry contraband bricks alongside cash bundles.",
      "Deposit raw cash at the nearest BuckMe Bank ATM immediately after pickup to avoid losing 15% on accidental wasted/busted respawns.",
      "Check coastal tide markers and submerged coral shelves in the Leonida Keys during daylight hours for maximum underwater visibility.",
    ],
  },
  hideout: {
    id: "hideout",
    label: "Gang Hideouts & Illegal Ops",
    shortLabel: "Gang Hideouts",
    color: "#ef4444",
    tailwindText: "text-red-400",
    tailwindBg: "bg-red-500",
    tailwindBorder: "border-red-500/40",
    badgeClasses: "bg-red-500/15 text-red-300 border border-red-500/30",
    seoTitle: "GTA 6 Gang Hideouts & Illegal Operations Raid Locations",
    seoDescription:
      "All raidable Gang Hideouts, cartel stash houses, and illegal operations in GTA 6 Leonida with vault rewards, weapon unlocks, and tactical entry strategies.",
    heroSubtitle:
      "High-payout syndicate strongholds, swamp moonshine labs, and dockside cartel warehouses stocked with cash safes and military-grade weaponry.",
    editorialIntro:
      "Gang Hideouts & Illegal Ops offer the highest repeatable combat payouts in the State of Leonida. Each stronghold features armed lookouts, reinforceable alarm panels, a locked office safe or contraband vault, and guaranteed high-tier weapon crates. Clearing a hideout cleanly without triggering police dispatch maximizes your take.",
    tacticalOverview: [
      "Cut exterior breaker boxes or neutralize rooftop spotters with a suppressed pistol before breaching the main warehouse floor.",
      "Always bring a heavy duffel bag and lockpick kit (or thermite charge) to crack reinforced back-office cartel safes.",
      "Park a fast getaway vehicle facing the nearest highway ramp before initiating the raid to outrun surviving gang interceptors.",
    ],
  },
  car: {
    id: "car",
    label: "Exotic Cars & Waink Targets",
    shortLabel: "Exotic Cars",
    color: "#3b82f6",
    tailwindText: "text-blue-400",
    tailwindBg: "bg-blue-500",
    tailwindBorder: "border-blue-500/40",
    badgeClasses: "bg-blue-500/15 text-blue-300 border border-blue-500/30",
    seoTitle: "GTA 6 Exotic Cars & Waink App Target Spawn Locations",
    seoDescription:
      "Where to find every high-value Exotic Car spawn and Waink App vehicle export target in Vice City, Starfish Island, and Ocean Drive.",
    heroSubtitle:
      "Rare hypercar spawns, celebrity mansion driveways, and high-bounty Waink App export vehicles across Vice Beach and Starfish Island.",
    editorialIntro:
      "Exotic Cars & Waink App Targets turn Grand Theft Auto's signature vehicle boosting into a lucrative precision hustle. Using a signal relay cloner and the underground Waink Export network, players can locate parked hypercars in affluent Vice City neighborhoods and deliver them scratch-free to container cranes or chop-shop bays.",
    tacticalOverview: [
      "Use an Immobilizer Bypass Module on modern Starfish Island hypercars to prevent GPS satellite tracking from alerting Leonida Highway Patrol.",
      "Avoid gunfire and collisions during transit—Waink App buyers deduct up to 35% of the export commission for bodywork or glass damage.",
      "Check Ocean Drive and Vice Beach hotel valet zones between 22:00 and 04:00 in-game time for the highest exotic spawn rates.",
    ],
  },
  fence: {
    id: "fence",
    label: "Safehouses & Fences/Dealers",
    shortLabel: "Fences & Safehouses",
    color: "#a855f7",
    tailwindText: "text-purple-400",
    tailwindBg: "bg-purple-500",
    tailwindBorder: "border-purple-500/40",
    badgeClasses:
      "bg-purple-500/15 text-purple-300 border border-purple-500/30",
    seoTitle: "GTA 6 Safehouses, Fences & Black Market Loot Dealers Map",
    seoDescription:
      "Every Safehouse, Black Market Fence, Pawn Dealer, and Contraband Buyer location in GTA 6 Leonida to launder stolen loot and save progress.",
    heroSubtitle:
      "Trusted underground buyers, pawn shop fronts, and coastal safehouses to offload stolen jewelry, cartel bricks, and hot gear.",
    editorialIntro:
      "Raw contraband and stolen jewelry won't spend at legitimate Vice City storefronts until you convert them into clean cash. Safehouses & Fences are your essential logistics backbone in Leonida—allowing you to liquidate duffel bag loot, clear heat, restock tactical tools, and secure your haul.",
    tacticalOverview: [
      "Never lead active police cruisers within two blocks of a Fence—dealers will lock their shutters until your wanted level completely clears.",
      "Rotate between different regional Fences (Keys, Vice City, Port Gellhorn) to avoid saturating a single buyer's daily cash reserve.",
      "Unlock coastal safehouses early so you have boat and vehicle storage near high-density smuggling corridors.",
    ],
  },
};

export const CATEGORY_LIST: CategoryMeta[] = [
  CATEGORY_METADATA.cash,
  CATEGORY_METADATA.hideout,
  CATEGORY_METADATA.car,
  CATEGORY_METADATA.fence,
];

const RAW_LOOT_LOCATIONS: LootLocation[] = [
  // ==========================================
  // 1. HIDDEN CASH & DRUG PACKAGES (8 ITEMS)
  // ==========================================
  {
    id: "cash-keys-drug-package",
    slug: "keys-hidden-drug-package",
    title: "Keys Hidden Drug Package",
    category: "cash",
    region: "Leonida Keys",
    rewardLabel: "$12,500 + 2x Sealed Yayo Bricks",
    rewardValue: 12500,
    description:
      "A waterproof cartel pelican case wedged beneath the rotting timber pilings of an abandoned stilted signal shack off the southern Leonida Keys channel.",
    tip: "Approach by jet ski from the south reef channel to avoid coastal patrol boats. Cut the padlock cord and take the package directly to the Keys Dockside Fence.",
    coords: [125, 285],
  },
  {
    id: "cash-beachfront-stash",
    slug: "vice-beachfront-lifeguard-stash",
    title: "Beachfront Stash",
    category: "cash",
    region: "Vice Beach",
    rewardLabel: "$7,500 Cash Bundle",
    rewardValue: 7500,
    description:
      "Tucked inside a false floor panel beneath Lifeguard Tower #14 on northern Vice Beach, left behind by a corrupt beach patrol courier.",
    tip: "Visit at dawn (05:30–07:00) when foot traffic is minimal. Crouch under the tower stairs and pry the salt-worn maintenance hatch.",
    coords: [615, 818],
  },
  {
    id: "cash-abandoned-pier-crate",
    slug: "abandoned-pier-smuggler-crate",
    title: "Abandoned Pier Crate",
    category: "cash",
    region: "Port Gellhorn",
    rewardLabel: "$9,000 + Micro SMG Drum Mag",
    rewardValue: 9000,
    description:
      "A barnacle-crusted waterproof smuggler crate suspended by frayed rope beneath the collapsed end of the old Port Gellhorn coal pier.",
    tip: "Shoot the rusted pulley chain from the shore or swim under the pier crossbeams at low tide to drop the crate onto the sandbar.",
    coords: [515, 195],
  },
  {
    id: "cash-grassrivers-airboat-cache",
    slug: "grassrivers-sunken-airboat-cache",
    title: "Sunken Airboat Lockbox",
    category: "cash",
    region: "Grassrivers",
    rewardLabel: "$11,000 Unmarked Bills",
    rewardValue: 11000,
    description:
      "A heavy steel lockbox bolted to the overturned hull of a smugglers' airboat half-swallowed by cypress roots in central Grassrivers.",
    tip: "Scan the mangrove bank for alligators before wading in. Stand on the exposed aluminum propeller cage while picking the lock.",
    coords: [330, 465],
  },
  {
    id: "cash-ocean-drive-neon-vent",
    slug: "ocean-drive-rooftop-neon-stash",
    title: "Ocean Drive Rooftop HVAC Stash",
    category: "cash",
    region: "Vice Beach",
    rewardLabel: "$8,500 + Fake ID Chip",
    rewardValue: 8500,
    description:
      "Hidden behind the humming pink neon transformer unit atop an Art Deco boutique hotel along southern Ocean Drive.",
    tip: "Use the alley fire escape behind the hotel kitchen, climb the service ladder, and disable the breaker before pulling the cash pouch.",
    coords: [410, 822],
  },
  {
    id: "cash-lake-leonida-floatplane",
    slug: "lake-leonida-crashed-floatplane-briefcase",
    title: "Crashed Floatplane Titanium Briefcase",
    category: "cash",
    region: "Lake Leonida",
    rewardLabel: "$16,000 Cartel Courier Payroll",
    rewardValue: 16000,
    description:
      "A courier's titanium briefcase resting in the flooded cockpit of a twin-engine floatplane submerged 15 feet below Lake Leonida's eastern cove.",
    tip: "Dive from a personal watercraft right above the yellow tail fin sticking out of the water; no scuba tank is required if your lung capacity is above 40%.",
    coords: [635, 545],
  },
  {
    id: "cash-ambrosia-drainage-tunnel",
    slug: "ambrosia-storm-drain-heist-bag",
    title: "Ambrosia Storm Drain Heist Bag",
    category: "cash",
    region: "Ambrosia Hills",
    rewardLabel: "$14,000 Armored Truck Spill",
    rewardValue: 14000,
    description:
      "An abandoned canvas armored-car sack stashed behind iron flood grates inside the Ambrosia Hills highway storm culvert.",
    tip: "Drive a dirt bike directly into the dry concrete flood channel south of the highway interchange to reach the inner maintenance alcove.",
    coords: [755, 645],
  },
  {
    id: "cash-kelly-airstrip-fuel-stash",
    slug: "kelly-county-airstrip-fuel-depot-stash",
    title: "Derelict Cropduster Hangar Safe",
    category: "cash",
    region: "Kelly County",
    rewardLabel: "$10,500 + Precision Rifle Scope",
    rewardValue: 10500,
    description:
      "Buried beneath floorboards inside a rusted aviation fuel shed on the perimeter of the old Kelly County dirt airstrip.",
    tip: "No guards patrol the shed at night, making this one of the easiest high-value northern cash pickups in Chapter 1.",
    coords: [860, 485],
  },

  // ==========================================
  // 2. GANG HIDEOUTS & ILLEGAL OPS (7 ITEMS)
  // ==========================================
  {
    id: "hideout-kingfishers-shacks",
    slug: "kingfishers-fishing-shacks",
    title: "Kingfishers Fishing Shacks",
    category: "hideout",
    region: "Grassrivers",
    rewardLabel: "$22,000 + Heavy Rifle",
    rewardValue: 22000,
    description:
      "A fortified maze of elevated wooden catwalks and bait shacks deep in the Grassrivers bayou used by swamp gunrunners to package automatic rifles.",
    tip: "Snipe the lookout on the rusted water tower first, then flank left along the wooden dock to grab the Heavy Rifle crate before breaching the main office.",
    coords: [295, 360],
  },
  {
    id: "hideout-kingpin-bowling-alley",
    slug: "kingpin-bowling-alley",
    title: "Kingpin Bowling Alley",
    category: "hideout",
    region: "Vice City",
    rewardLabel: "$28,500 + Suppressed Tactical SMG",
    rewardValue: 28500,
    description:
      "A neon-drenched retro bowling alley in midtown Vice City serving as the regional counting house and high-stakes bookmaking front for a local syndicate.",
    tip: "Enter through the pin-setter mechanical corridor in the rear alley. Take out the two technicians quietly to reach the upstairs manager's vault unalerted.",
    coords: [540, 675],
  },
  {
    id: "hideout-port-gellhorn-warehouse",
    slug: "port-gellhorn-container-warehouse",
    title: "Port Gellhorn Warehouse",
    category: "hideout",
    region: "Port Gellhorn",
    rewardLabel: "$32,000 + Combat Shotgun & Armor",
    rewardValue: 32000,
    description:
      "Terminal Warehouse 4B at the Port Gellhorn shipping docks, where contraband electronics and stolen military hardware are stripped for overseas transport.",
    tip: "Climb the orange gantry crane outside to access the skylight catwalk. Clearing from high ground keeps the shotgun enforcers from pinning you behind containers.",
    coords: [585, 225],
  },
  {
    id: "hideout-keys-marina-chop-dock",
    slug: "leonida-keys-smuggler-marina",
    title: "Blackfin Marina Smuggler Slip",
    category: "hideout",
    region: "Leonida Keys",
    rewardLabel: "$24,000 + Speedboat Keycard",
    rewardValue: 24000,
    description:
      "A private dry-dock boathouse in the middle Leonida Keys where go-fast cigarette boats unload nocturnal shipments from across the straits.",
    tip: "Shoot the red fuel drums near the dry-dock hoist to eliminate the main unloading crew in one blast, then escape using the moored Twin-Vee interceptor boat.",
    coords: [155, 415],
  },
  {
    id: "hideout-little-haiti-print-shop",
    slug: "vice-city-counterfeit-print-works",
    title: "Solis Counterfeit Print Works",
    category: "hideout",
    region: "Vice City",
    rewardLabel: "$26,000 + Uncut Currency Plates",
    rewardValue: 26000,
    description:
      "An industrial offset printing plant behind boarded storefronts in Vice City running round-the-clock counterfeit polymer bills and forged passports.",
    tip: "Disable the rooftop siren box before cutting the loading bay roll-up door, otherwise two armored SUVs of reinforcements arrive within 30 seconds.",
    coords: [465, 655],
  },
  {
    id: "hideout-lake-leonida-meth-barge",
    slug: "lake-leonida-anchored-lab-barge",
    title: "Anchored Dredge Barge Lab",
    category: "hideout",
    region: "Lake Leonida",
    rewardLabel: "$30,000 + Thermite Charges (x3)",
    rewardValue: 30000,
    description:
      "A decommissioned industrial sand-dredging barge anchored off Lake Leonida's western shore, converted into a heavily guarded floating synthetic lab.",
    tip: "Use a suppressed marksman rifle from the western cypress bluff to clear the deck guards before boarding via jet ski.",
    coords: [665, 425],
  },
  {
    id: "hideout-kelly-scrapyard-bunker",
    slug: "kelly-county-auto-crusher-compound",
    title: "Ironjaw Auto Crusher Compound",
    category: "hideout",
    region: "Kelly County",
    rewardLabel: "$35,000 + Heavy Body Armor & LMG",
    rewardValue: 35000,
    description:
      "A sprawling rural salvage yard and underground storm bunker in Kelly County run by an outlaw biker militia stockpiling automatic weapons.",
    tip: "Watch out for guard dogs patrolling the stacked car corridors. Use the magnet crane controls in the central booth to drop ajunked sedan on the bunker entrance turret.",
    coords: [835, 335],
  },

  // ==========================================
  // 3. EXOTIC CARS & WAINK TARGETS (6 ITEMS)
  // ==========================================
  {
    id: "car-vice-beach-hotel-parking",
    slug: "vice-beach-hotel-parking",
    title: "Vice Beach Hotel Parking",
    category: "car",
    region: "Vice Beach",
    rewardLabel: "$45,000 Waink Export (Pegassi Torero XO)",
    rewardValue: 45000,
    description:
      "Valet VIP podium outside the Grand Palms Resort on Vice Beach where a custom neon-trimmed Pegassi hypercar is parked under security camera coverage.",
    tip: "Bribe or knockout the valet attendant behind the luggage cart to steal the key fob cleanly without triggering the car's ultrasonic alarm.",
    coords: [555, 812],
  },
  {
    id: "car-starfish-island-driveway",
    slug: "starfish-island-driveway",
    title: "Starfish Island Driveway",
    category: "car",
    region: "Starfish Island",
    rewardLabel: "$55,000 Waink Export (Grotti Cheetah Classic GT)",
    rewardValue: 55000,
    description:
      "Circular palm-lined driveway of Villa Mendoza on Starfish Island housing a pristine collector-spec Grotti Cheetah Classic GT.",
    tip: "Hop the seawall from a quiet dinghy on the north side of the island, hack the driveway gate keypad, and exit east toward Vice Beach to dodge bridge spike strips.",
    coords: [495, 758],
  },
  {
    id: "car-ocean-drive-exotic-spawn",
    slug: "ocean-drive-exotic-spawn",
    title: "Ocean Drive Exotic Spawn",
    category: "car",
    region: "Vice Beach",
    rewardLabel: "$38,000 Waink Export (Pfister Comet S2 Cabrio)",
    rewardValue: 38000,
    description:
      "Curbside neon strip outside the Eclipse Lounge on Ocean Drive where high-roller club owners park drop-top Pfister sports cars nightly.",
    tip: "Best boosted between 23:00 and 03:00. Pull straight onto the MacArthur Causeway bridge to hit top speed before Vice Beach patrol cruisers can box you in.",
    coords: [455, 825],
  },
  {
    id: "car-ambrosia-country-club-valet",
    slug: "ambrosia-hills-country-club-exotic",
    title: "Ambrosia Country Club Paddock",
    category: "car",
    region: "Ambrosia Hills",
    rewardLabel: "$42,000 Waink Export (Benefactor Schlagen GT)",
    rewardValue: 42000,
    description:
      "Members-only covered paddock at the Ambrosia Hills Golf & Racquet Club featuring a matte-black Benefactor Schlagen GT.",
    tip: "Wear smart-casual club attire so private security guards ignore you until you actually fire the engine.",
    coords: [730, 710],
  },
  {
    id: "car-port-gellhorn-impound-bay",
    slug: "port-gellhorn-customs-seized-supercar",
    title: "Port Customs Seized Container Bay",
    category: "car",
    region: "Port Gellhorn",
    rewardLabel: "$48,000 Waink Export (Truffade Nero Custom)",
    rewardValue: 48000,
    description:
      "A seized grey-market Truffade hypercar locked inside an open-sided customs inspection container at the Port Gellhorn north yard.",
    tip: "Cut the chain-link perimeter fence near the rail siding and drive out along the dry train tracks to bypass the guarded main tollgate.",
    coords: [635, 255],
  },
  {
    id: "car-keys-resort-helipad-coupe",
    slug: "leonida-keys-sunset-resort-exotic",
    title: "Sunset Key Resort Marina Lot",
    category: "car",
    region: "Leonida Keys",
    rewardLabel: "$36,000 Waink Export (Enus Paragon R)",
    rewardValue: 36000,
    description:
      "Parked beside the private yacht concourse at Sunset Key Resort, this armored luxury coupe is a priority target on the Waink App export board.",
    tip: "Watch the single Overseas Highway bridge checkpoint heading north—keep off-road tires ready to cut across the sandy shoulder if police set a roadblock.",
    coords: [185, 525],
  },

  // ==========================================
  // 4. SAFEHOUSES & FENCES/DEALERS (4 ITEMS)
  // ==========================================
  {
    id: "fence-keys-dockside",
    slug: "keys-dockside-fence",
    title: "Keys Dockside Fence",
    category: "fence",
    region: "Leonida Keys",
    rewardLabel: "+15% Bonus on Marine & Cartel Contraband",
    rewardValue: 5000,
    description:
      "Operated out of a weathered bait-and-tackle barge in the middle Leonida Keys, Mateo buys waterlogged drug packages, pearls, and salvaged cargo at premium rates.",
    tip: "Has both a deep-water boat slip and a seaplane buoy, making it the fastest drop-off point after sweeping Leonida Keys reef stashes.",
    coords: [145, 375],
  },
  {
    id: "fence-vice-pawn-dealer",
    slug: "vice-pawn-and-loot-dealer",
    title: "Vice Pawn & Loot Dealer",
    category: "fence",
    region: "Vice City",
    rewardLabel: "Full Market Payout + Safehouse Locker",
    rewardValue: 5000,
    description:
      "A neon-lit 24-hour jewelry & electronics pawn shop in central Vice City with a reinforced backroom vault and upstairs safehouse cot.",
    tip: "Use the rear roll-up garage door in the alley to unload duffel bags out of sight of street patrols, and restock lockpicks at a 20% discount.",
    coords: [510, 705],
  },
  {
    id: "fence-back-alley-buyer",
    slug: "port-gellhorn-back-alley-buyer",
    title: "Back-Alley Buyer & Chop Broker",
    category: "fence",
    region: "Port Gellhorn",
    rewardLabel: "Instant Cash for Weapons, Plates & Hot Parts",
    rewardValue: 5000,
    description:
      "Tucked behind an auto-glass repair shop in Port Gellhorn's industrial district, this no-questions-asked broker liquidates stolen raid weapons and Waink vehicle tags.",
    tip: "Ideal drop-off immediately after raiding the Port Gellhorn Warehouse or boosting cars from the customs container yard.",
    coords: [560, 275],
  },
  {
    id: "fence-grassrivers-stilt-safehouse",
    slug: "grassrivers-bayou-safehouse-and-fence",
    title: "Cypress Stilt Safehouse & Smuggler Trader",
    category: "fence",
    region: "Grassrivers",
    rewardLabel: "Safehouse Bed, Boat Slip & Contraband Exchange",
    rewardValue: 5000,
    description:
      "A camouflaged tin-roof stilt cabin on the northern edge of Grassrivers offering a wardrobe, weapon locker, airboat slip, and direct barter for swamp raid loot.",
    tip: "Police helicopters lose line-of-sight under the dense cypress canopy here, making it the best emergency cooldown hideout in central Leonida.",
    coords: [375, 535],
  },
];

const CATEGORY_DEFAULT_IMAGES: Record<LocationCategory, string> = {
  cash: "/images/pins/cash-preview.svg",
  hideout: "/images/pins/hideout-preview.svg",
  car: "/images/pins/car-preview.svg",
  fence: "/images/pins/fence-preview.svg",
};

export const LOOT_LOCATIONS: LootLocation[] = RAW_LOOT_LOCATIONS.map((loc) => ({
  ...loc,
  reward: loc.reward ?? loc.rewardLabel,
  image: loc.image ?? CATEGORY_DEFAULT_IMAGES[loc.category],
}));

export const TOTAL_LOOT_COUNT = LOOT_LOCATIONS.length;

export const TOTAL_POSSIBLE_REWARD_VALUE = LOOT_LOCATIONS.reduce(
  (sum, loc) => sum + loc.rewardValue,
  0
);

export function getLocationsByCategory(
  category: LocationCategory
): LootLocation[] {
  return LOOT_LOCATIONS.filter((loc) => loc.category === category);
}

export function getLocationById(id: string): LootLocation | undefined {
  return LOOT_LOCATIONS.find((loc) => loc.id === id);
}

export function isValidCategory(value: string): value is LocationCategory {
  return (
    value === "cash" ||
    value === "hideout" ||
    value === "car" ||
    value === "fence"
  );
}
