// Pure types + presentational config. NO database imports here, so this is
// safe to import from client components (ProductCard, CartDrawer, etc.).

export type Category = "Outerwear" | "Knitwear" | "Shirts" | "Pants";
export type Gender = "Men" | "Women";

export type Product = {
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  drop: string;
  gender: Gender;
  category: Category;
  colorway: string;
  image: string;
  hoverImage?: string;
  sizes: string[];
  description: string;
  soldOut?: boolean;
  feature?: boolean;
};

// Maps a snake_case database row to the Product shape used across the UI.
export function mapRow(r: Record<string, unknown>): Product {
  return {
    slug: r.slug as string,
    name: r.name as string,
    price: r.price as number,
    compareAt: (r.compare_at as number) ?? undefined,
    drop: (r.drop as string) ?? "VOL. 04",
    gender: r.gender as Gender,
    category: r.category as Category,
    colorway: (r.colorway as string) ?? "",
    image: r.image as string,
    hoverImage: (r.hover_image as string) ?? undefined,
    sizes: (r.sizes as string[]) ?? [],
    description: (r.description as string) ?? "",
    soldOut: (r.sold_out as boolean) ?? false,
    feature: (r.featured as boolean) ?? false,
  };
}

const img = (name: string) => `/images/${name}`;

// Category tiles (static representative imagery)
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
  bannerCraft: img("banner-craft.jpg"),
  bannerCouch: img("banner-couch.jpg"),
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

export function formatPKR(amount: number): string {
  return "PKR " + amount.toLocaleString("en-PK");
}
