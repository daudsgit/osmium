export type Category = "Outerwear" | "Knitwear" | "Shirts" | "Pants";
export type Gender = "Men" | "Women";

export type Product = {
  slug: string;
  name: string;
  price: number; // PKR
  compareAt?: number;
  drop: string;
  gender: Gender;
  category: Category;
  colorway: string;
  image: string;
  hoverImage?: string; // optional; omitted => zoom-on-hover (no shared images)
  sizes: string[];
  description: string;
  soldOut?: boolean;
  feature?: boolean; // larger tile in the catalogue
};

const img = (name: string) => `/images/${name}`;

export const products: Product[] = [
  // ───────────────── MEN ─────────────────
  {
    slug: "sandstorm-suede-jacket",
    name: "Sandstorm Suede Jacket",
    price: 32000,
    drop: "VOL. 04",
    gender: "Men",
    category: "Outerwear",
    colorway: "Rust",
    image: img("look-suede.jpg"),
    sizes: ["M", "L", "XL"],
    feature: true,
    description:
      "Goat-suede blouson in a deep rust, garment-dyed for depth. Snap placket, side-entry pockets, and a clean collarless neckline.",
  },
  {
    slug: "highland-wool-overcoat",
    name: "Highland Wool Overcoat",
    price: 38000,
    compareAt: 45000,
    drop: "VOL. 04",
    gender: "Men",
    category: "Outerwear",
    colorway: "Vermilion",
    image: img("look-overcoat.jpg"),
    sizes: ["S", "M", "L", "XL"],
    description:
      "A single-breasted overcoat in pressed virgin wool, dyed a deep vermilion. Spread collar, welted pockets, knee-grazing length.",
  },
  {
    slug: "seafoam-fisherman-knit",
    name: "Seafoam Fisherman Knit",
    price: 18900,
    drop: "VOL. 04",
    gender: "Men",
    category: "Knitwear",
    colorway: "Undyed Cream",
    image: img("look-knit-men.jpg"),
    sizes: ["S", "M", "L", "XL"],
    feature: true,
    description:
      "A heavy-gauge fisherman's rib in undyed wool. Oversized through the body with a high funnel neck. Dense, weighted, warm.",
  },
  {
    slug: "essential-poplin-shirt",
    name: "Essential Poplin Shirt",
    price: 9800,
    drop: "VOL. 04",
    gender: "Men",
    category: "Shirts",
    colorway: "Optic White",
    image: img("look-poplin.jpg"),
    sizes: ["S", "M", "L", "XL"],
    description:
      "A relaxed poplin shirt in a fluid cotton-cupro. Hidden placket, soft collar, and a clean drape that catches the light.",
  },
  {
    slug: "jacquard-co-ord-jacket",
    name: "Jacquard Co-ord Jacket",
    price: 21500,
    drop: "VOL. 04",
    gender: "Men",
    category: "Outerwear",
    colorway: "Fern",
    image: img("look-jacquard.jpg"),
    sizes: ["S", "M", "L", "XL"],
    description:
      "A boxy work jacket in a tonal monogram jacquard. Cut to wear with the matching trouser, or broken up across the wardrobe.",
  },
  {
    slug: "crochet-camp-shirt",
    name: "Crochet Camp Shirt",
    price: 11200,
    drop: "VOL. 03",
    gender: "Men",
    category: "Shirts",
    colorway: "Ecru",
    image: img("look-crochet.jpg"),
    sizes: ["S", "M", "L"],
    description:
      "An open hand-crochet camp shirt in ecru cotton. Worn over a tank or bare — a hot-weather heritage piece.",
  },
  {
    slug: "field-pleated-trouser",
    name: "Field Pleated Trouser",
    price: 14500,
    drop: "VOL. 04",
    gender: "Men",
    category: "Pants",
    colorway: "Charcoal",
    image: img("look-trouser.jpg"),
    sizes: ["28", "30", "32", "34", "36"],
    description:
      "Double-pleated wool trouser with a relaxed leg and a clean break. Extended tab closure, slant pockets, unfinished hem.",
  },
  {
    slug: "noir-camp-collar-shirt",
    name: "Noir Camp-Collar Shirt",
    price: 9800,
    drop: "VOL. 03",
    gender: "Men",
    category: "Shirts",
    colorway: "Washed Black",
    image: img("look-shirt.jpg"),
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    description:
      "Garment-washed cotton camp-collar shirt with a relaxed body and tonal buttons. Wears open as a light overshirt or closed.",
  },

  // ───────────────── WOMEN ─────────────────
  {
    slug: "cocoon-wool-coat",
    name: "Cocoon Wool Coat",
    price: 36000,
    drop: "VOL. 04",
    gender: "Women",
    category: "Outerwear",
    colorway: "Burgundy",
    image: img("women-coat.jpg"),
    sizes: ["XS", "S", "M", "L"],
    feature: true,
    description:
      "An oversized cocoon coat in pressed wool, dyed deep burgundy. Dropped shoulder, exaggerated sleeve, and a single concealed closure.",
  },
  {
    slug: "sculpted-wool-blazer",
    name: "Sculpted Wool Blazer",
    price: 27500,
    drop: "VOL. 04",
    gender: "Women",
    category: "Outerwear",
    colorway: "Ivory",
    image: img("women-blazer.jpg"),
    sizes: ["XS", "S", "M", "L"],
    description:
      "A double-breasted blazer with a sculpted, rounded shoulder in ivory wool. Worn with the matching column skirt or alone.",
  },
  {
    slug: "powder-trench-coat",
    name: "Powder Trench Coat",
    price: 31000,
    drop: "VOL. 04",
    gender: "Women",
    category: "Outerwear",
    colorway: "Powder Blue",
    image: img("women-trench.jpg"),
    sizes: ["XS", "S", "M", "L"],
    description:
      "A relaxed double-breasted trench in powder-blue cotton gabardine. Self-belt, storm flap, and a fluid below-knee length.",
  },
  {
    slug: "pointelle-knit-top",
    name: "Pointelle Knit Top",
    price: 12900,
    compareAt: 16500,
    drop: "VOL. 03",
    gender: "Women",
    category: "Knitwear",
    colorway: "Rose",
    image: img("women-knit.jpg"),
    sizes: ["XS", "S", "M", "L"],
    feature: true,
    description:
      "A fine-gauge ribbed top with a high neck and a pointelle texture. Worn here with the open-knit column skirt.",
  },
  {
    slug: "block-print-shirt-jacket",
    name: "Block-Print Shirt Jacket",
    price: 17800,
    drop: "VOL. 04",
    gender: "Women",
    category: "Shirts",
    colorway: "Garden",
    image: img("women-blockprint.jpg"),
    sizes: ["XS", "S", "M", "L"],
    description:
      "An overshirt cut from patchwork block-printed cotton — an archive of South Asian florals reassembled into one piece.",
  },
  {
    slug: "crimson-silk-trouser",
    name: "Crimson Silk Trouser",
    price: 13500,
    drop: "VOL. 04",
    gender: "Women",
    category: "Pants",
    colorway: "Crimson",
    image: img("women-silk.jpg"),
    sizes: ["XS", "S", "M", "L"],
    description:
      "A fluid wide-leg trouser in crimson sandwashed silk. High rise, deep pleat, and a liquid drape. Pairs with the silk tunic.",
  },
];

export function getProducts(opts?: { gender?: Gender; category?: string; saleOnly?: boolean }) {
  let list = products;
  if (opts?.gender) list = list.filter((p) => p.gender === opts.gender);
  if (opts?.category && opts.category !== "All")
    list = list.filter((p) => p.category === opts.category);
  if (opts?.saleOnly) list = list.filter((p) => p.compareAt && p.compareAt > p.price);
  return list;
}

// Rastah-style category tiles (representative imagery)
export const categoryTiles: { label: Category; image: string; href: string }[] =
  [
    { label: "Outerwear", image: img("look-suede.jpg"), href: "/shop?category=Outerwear" },
    { label: "Knitwear", image: img("look-knit-men.jpg"), href: "/shop?category=Knitwear" },
    { label: "Shirts", image: img("look-poplin.jpg"), href: "/shop?category=Shirts" },
    { label: "Pants", image: img("look-trouser.jpg"), href: "/shop?category=Pants" },
  ];

// hero / banners / editorial
export const media = {
  hero: img("look-bomber.jpg"),
  bannerCraft: img("banner-craft.jpg"), // HD landscape — figures + woven cloth
  bannerCouch: img("banner-couch.jpg"), // HD landscape — red couch in hills
  // two-portrait split (Zara-style) for sections lacking a good landscape
  splitLeft: img("editorial-pleated.jpg"),
  splitRight: img("editorial-duster.jpg"),
  editorialHeritage: img("editorial-heritage.jpg"),
  bwHorse: img("bw-horse.jpg"),
  bwRobe: img("bw-robe.jpg"),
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
};

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPKR(amount: number): string {
  return "PKR " + amount.toLocaleString("en-PK");
}
