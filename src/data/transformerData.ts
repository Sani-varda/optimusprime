// ═══════════════════════════════════════════════════════════════════
// CINEMATIC TRANSFORMER — DATA LAYER
// ═══════════════════════════════════════════════════════════════════

export const SEQUENCE_CONFIG = {
  totalFrames: 69,
  folder: "/images/transformer-sequence/",
  filePrefix: "ezgif-frame-",
  fileExtension: ".jpg",
  scrollLength: "500vh",
} as const;

export const HERO_IMAGES = {
  truck: "/images/hero-1-truck.jpg",
  knight_head: "/images/hero-3-head.jpg",
  about_hero: "/images/hero-3-head.jpg",
} as const;

export const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "SPECS", href: "#specs" },
  { label: "CAPABILITIES", href: "#gallery" },
  { label: "CONTACT", href: "#contact" },
] as const;

// ─── HUD SCROLL PHASES ─────────────────────────────────────────────
// Tuned for 69 frames of transformation
export interface HudPhase {
  id: string;
  range: [number, number]; // [start, end] of scroll progress 0→1
  tag: string;
  title: string;
  subtitle?: string;
  readouts?: { label: string; value: string }[];
  statusText?: string;
}

export const HUD_PHASES: HudPhase[] = [
  {
    id: "presence",
    range: [0, 0.28],
    tag: "SYS://INIT",
    title: "TRANSFORMATION\nSEQUENCE",
    subtitle: "Frame-by-frame cinematic direction.",
    statusText: "[ SCROLL TO INITIATE TRANSFORMATION ]",
  },
  {
    id: "transform",
    range: [0.28, 0.55],
    tag: "SYS://SHIFT",
    title: "SHIFTING\nCORE ENGAGED",
    subtitle: "Reconfiguration in progress.",
    readouts: [
      { label: "FRAME", value: "ACTIVE" },
      { label: "INTEGRITY", value: "NOMINAL" },
      { label: "STATUS", value: "MORPHING" },
      { label: "POWER", value: "SURGE" },
    ],
    statusText: "[ SYSTEM: SHIFTING — CORE ENGAGED ]",
  },
  {
    id: "peak",
    range: [0.55, 0.75],
    tag: "TAC://APEX",
    title: "APEX\nFORM",
    subtitle: "Peak transformation achieved.",
    readouts: [
      { label: "MASS", value: "REDISTRIBUTED" },
      { label: "ARMOR", value: "DEPLOYED" },
      { label: "WEAPONS", value: "ONLINE" },
    ],
    statusText: "[ TRANSFORMATION: 88% COMPLETE ]",
  },
  {
    id: "arrival",
    range: [0.75, 1.0],
    tag: "CMD://PRIME",
    title: "CINEMATIC\nTRANSFORMATION",
    subtitle: "DIRECTED BY AUTOBOTS",
    statusText: "[ TILL ALL ARE ONE ]",
  },
];

// ─── STATS (for traditional section below) ─────────────────────────
export const STATS = [
  { value: "28", suffix: "FT", label: "FEET TALL" },
  { value: "4.3", suffix: "T", label: "TONS WEIGHT" },
  { value: "69", suffix: "", label: "TOTAL FRAMES" },
  { value: "∞", suffix: "", label: "POWER OUTPUT" },
];

// ─── SPECS (Categorized) ──────────────────────────────────────────
export const SPECS = {
  CHASSIS: [
    { label: "DESIGNATION", value: "Optimus Prime" },
    { label: "CLASS", value: "Autobot Commander" },
    { label: "ALLOY", value: "Cybertronian Tempered Steel" },
    { label: "MASS", value: "Medium-Heavy Combat Frame" },
  ],
  SYSTEMS: [
    { label: "POWER CORE", value: "Matrix of Leadership" },
    { label: "OS", value: "Prime Command v9.4" },
    { label: "OPTICS", value: "Multi-Spectrum Visualizer" },
    { label: "INTEGRITY", value: "Adaptive Self-Repair" },
  ],
  TACTICAL: [
    { label: "ARMAMENT", value: "Knight's Temenos Sword" },
    { label: "DEFENSE", value: "Cybertronian Alloy Shield" },
    { label: "RATING", value: "Tactical Specialist" },
    { label: "STATUS", value: "Battle-Tested" },
  ],
};

// ─── FEATURES ───────────────────────────────────────────────────────
export const FEATURES = [
  {
    tag: "AI CORE",
    title: "AUTONOMOUS COMBAT INTELLIGENCE",
    description:
      "Advanced neural processing enables real-time threat analysis and strategic adaptation across any battlefield environment.",
  },
  {
    tag: "DEFENSE",
    title: "CYBERTRONIAN ALLOY CHASSIS",
    description:
      "Self-repairing armor constructed from living metal, capable of withstanding orbital re-entry temperatures and multi-ton impacts.",
  },
  {
    tag: "TRANSFORM",
    title: "VARIABLE GEOMETRY TRANSFORMATION",
    description:
      "Seamless reconfiguration between vehicular and bipedal modes with zero mechanical failure rate.",
  },
  {
    tag: "OPTICS",
    title: "MATRIX-ENHANCED OPTICS",
    description:
      "Multi-spectrum vision system spanning infrared to ultraviolet, with quantum-entangled targeting precision.",
  },
  {
    tag: "COMMAND",
    title: "MATRIX OF LEADERSHIP",
    description:
      "Direct link to the collective wisdom of the Primes, providing tactical oversight and localized energy fields.",
  },
  {
    tag: "PROPULSION",
    title: "SOLAR-THERMAL ION THRUSTERS",
    description:
      "Integrated boosters for high-altitude tactical deployment and rapid repositioning during combat.",
  },
];

// ─── ARSENAL ──────────────────────────────────────────────────────
export const ARSENAL = [
  {
    name: "TEMENOS SWORD",
    type: "PRIME ARTICULATED BLADE",
    stats: [
      { label: "LENGTH", value: "14.2 FT" },
      { label: "MATERIAL", value: "ION-FORGED STEEL" },
      { label: "OUTPUT", value: "2.4GW THERMAL" },
    ],
    description:
      "A ceremonial weapon of the Primes, capable of channeling pure Spark energy into every strike.",
  },
  {
    name: "CYBERTRONIAN SHIELD",
    type: "DEFENSIVE KINETIC SHOCK",
    stats: [
      { label: "MASS", value: "1.2 TONS" },
      { label: "CHARGE", value: "KINETIC STORAGE" },
      { label: "STRENGTH", value: "UNBREAKABLE" },
    ],
    description:
      "Absorption-based defense system that redirects incoming kinetic energy into a localized shockwave.",
  },
];

// ─── MISSION LOGS ──────────────────────────────────────────────────
export const MISSION_LOGS = [
  {
    year: "EARTH ARRIVAL",
    title: "MISSION: FIRST CONTACT",
    status: "COMPLETE",
    details:
      "Establishment of the Autobot presence and initial treaty with human sectors.",
  },
  {
    year: "THE ALLSPARK WAR",
    title: "OPERATION: MISSION CITY",
    status: "VICTORY",
    details:
      "Prevention of planetary-scale terraforming via the destruction of the Allspark core.",
  },
  {
    year: "MOON ENGAGEMENT",
    title: "DEFENSE OF DARK SIDE",
    status: "CRITICAL",
    details:
      "Interception of the Pillars and defeat of Sentinel Prime.",
  },
  {
    year: "KNIGHT'S TEMENOS",
    title: "RECLAMATION OF THE PRIME",
    status: "SUCCESS",
    details:
      "Awakening of the Dinobots and the reclamation of the Sword of Judgement.",
  },
];
