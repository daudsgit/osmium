// Editable site content. Stored as a single JSON object in Supabase Storage
// (admin writes it, storefront reads it), merged over these safe defaults so a
// missing/blank field always falls back and the design never breaks.

export type SplitContent = {
  left: string;
  right: string;
  script: string;
  heading: string;
  cta: string;
};

export type SiteContent = {
  announcements: string[];
  campaign: { volume: string; name: string };
  hero: { image: string; script: string; headline: string; subtext: string; cta: string };
  band: SplitContent; // two-portrait band (crisp on wide screens)
  editorial: { image: string; script: string; heading: string; body: string; cta: string };
  enclave: { image: string; script: string; body: string; cta: string };
  categoryTiles: { label: string; image: string }[];
  // two-portrait banner per category (crisp on wide screens). right optional => single image.
  collectionBanners: Record<string, { left: string; right: string }>;
  lookbook: string[];
  // object-position per image slot, e.g. "50% 30%". Reader falls back to "center".
  positions: Record<string, string>;
};

const img = (n: string) => `/images/${n}`;

export const DEFAULTS: SiteContent = {
  announcements: [
    "Free shipping on orders over PKR 15,000",
    "Vol. 04 · Threads of Heritage · Out now",
    "Complimentary alterations on all tailoring",
  ],
  campaign: { volume: "Volume 04", name: "Threads of Heritage" },
  hero: {
    image: img("look-bomber.jpg"),
    script: "Discover the Collection",
    headline: "THREADS OF HERITAGE",
    subtext: "Vol. 04 launches soon · Waitlist access 9PM PKT",
    cta: "Join Waitlist",
  },
  band: {
    left: img("editorial-pleated.jpg"),
    right: img("editorial-duster.jpg"),
    script: "Volume 04",
    heading: "THREADS OF HERITAGE",
    cta: "Discover the Volume",
  },
  editorial: {
    image: img("editorial-heritage.jpg"),
    script: "The Atelier",
    heading: "REINTERPRETING HERITAGE",
    body: "Osmium reworks South Asian craft: block prints, hand-finishing, heavyweight cloth, through a contemporary, drop-based lens. Made in small volumes in Pakistan. No restocks.",
    cta: "Our Story",
  },
  enclave: {
    image: img("bw-horse.jpg"),
    script: "Join the Enclave",
    body: "10% off your first order · Early access to every drop · Points on all spend",
    cta: "Sign Up",
  },
  categoryTiles: [
    { label: "Outerwear", image: img("look-suede.jpg") },
    { label: "Knitwear", image: img("look-knit-men.jpg") },
    { label: "Shirts", image: img("look-poplin.jpg") },
    { label: "Pants", image: img("look-trouser.jpg") },
  ],
  collectionBanners: {
    All: { left: img("editorial-pleated.jpg"), right: img("editorial-duster.jpg") },
    Outerwear: { left: img("look-suede.jpg"), right: img("look-overcoat.jpg") },
    Knitwear: { left: img("look-knit-men.jpg"), right: img("women-knit.jpg") },
    Shirts: { left: img("look-poplin.jpg"), right: img("look-crochet.jpg") },
    Pants: { left: img("look-trouser.jpg"), right: img("women-silk.jpg") },
  },
  lookbook: [
    "look-bomber.jpg",
    "editorial-chartreuse.jpg",
    "look-knit-men.jpg",
    "editorial-carpet.jpg",
    "women-coat.jpg",
    "editorial-leaf.jpg",
    "look-overcoat.jpg",
    "editorial-heritage.jpg",
    "editorial-lake.jpg",
    "look-poplin.jpg",
    "editorial-hoops.jpg",
    "women-blockprint.jpg",
  ].map(img),
  positions: {
    hero_image: "center 25%",
    enclave_image: "center 30%",
  },
};

// object-position for an image slot (defaults to "center").
export function objPos(c: SiteContent, key: string): string {
  return c.positions?.[key] || "center";
}

export const CONTENT_PATH = "site/content.json";

function publicUrl() {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/${CONTENT_PATH}`;
}

// Storefront read — always returns a complete object (defaults fill any gaps).
export async function getContent(): Promise<SiteContent> {
  try {
    const res = await fetch(`${publicUrl()}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return DEFAULTS;
    const stored = (await res.json()) as Partial<SiteContent>;
    return mergeContent(stored);
  } catch {
    return DEFAULTS;
  }
}

// Accepts a string (old single-image format) or { left, right }, returns { left, right }.
function normBanner(
  v: unknown,
  def: { left: string; right: string }
): { left: string; right: string } {
  if (!v) return def;
  if (typeof v === "string") return { left: v, right: "" };
  const o = v as { left?: string; right?: string };
  return { left: o.left || def.left, right: o.right ?? "" };
}

// Field-wise merge so partial saves still render fully.
export function mergeContent(stored: Partial<SiteContent>): SiteContent {
  return {
    announcements: stored.announcements?.length ? stored.announcements : DEFAULTS.announcements,
    campaign: { ...DEFAULTS.campaign, ...stored.campaign },
    hero: { ...DEFAULTS.hero, ...stored.hero },
    band: { ...DEFAULTS.band, ...stored.band },
    editorial: { ...DEFAULTS.editorial, ...stored.editorial },
    enclave: { ...DEFAULTS.enclave, ...stored.enclave },
    categoryTiles: stored.categoryTiles?.length ? stored.categoryTiles : DEFAULTS.categoryTiles,
    collectionBanners: Object.fromEntries(
      Object.keys(DEFAULTS.collectionBanners).map((k) => [
        k,
        normBanner((stored.collectionBanners as Record<string, unknown>)?.[k], DEFAULTS.collectionBanners[k]),
      ])
    ),
    lookbook: stored.lookbook?.length ? stored.lookbook : DEFAULTS.lookbook,
    positions: { ...DEFAULTS.positions, ...stored.positions },
  };
}
