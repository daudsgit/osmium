import Link from "next/link";
import { Gender } from "@/lib/products";
import { getProducts } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";

export const metadata = { title: "Collection — Osmium" };
export const revalidate = 0;

const categories = ["All", "Outerwear", "Knitwear", "Shirts", "Pants"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sale?: string; gender?: string }>;
}) {
  const sp = await searchParams;
  const category = sp.category ?? "All";
  const saleOnly = sp.sale === "1";
  const gender = (sp.gender as Gender) || undefined;

  const list = await getProducts({ gender, category, saleOnly });

  const title = saleOnly
    ? "Sale"
    : gender
    ? `${gender}'s Collection`
    : category !== "All"
    ? category
    : "The Collection";

  return (
    <div className="w-full px-3 pb-24 pt-14 sm:px-4">
      {/* editorial header */}
      <header className="mb-10 text-center">
        <p className="font-script text-3xl text-white sm:text-4xl">Volume 04</p>
        <h1 className="font-display mt-1 text-5xl uppercase leading-none text-white sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[12px] uppercase tracking-[0.18em] text-muted-fg">
          Heavyweight pieces, produced in small volumes. No restocks.
        </p>

        {/* category sub-nav */}
        <div className="no-scrollbar mt-7 flex justify-center gap-6 overflow-x-auto">
          {categories.map((c) => {
            const active = c === category && !saleOnly;
            const params = new URLSearchParams();
            if (gender) params.set("gender", gender);
            if (c !== "All") params.set("category", c);
            const href = `/shop${params.toString() ? `?${params}` : ""}`;
            return (
              <a
                key={c}
                href={href}
                className={`whitespace-nowrap pb-1 text-[12px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "border-b border-white text-white"
                    : "text-white/45 hover:text-white"
                }`}
              >
                {c}
              </a>
            );
          })}
        </div>
      </header>

      <FilterBar count={list.length} gender={gender} />

      {list.length === 0 ? (
        <p className="py-24 text-center text-sm text-muted-fg">
          Nothing here yet. Check back for the next volume.
        </p>
      ) : (
        /* magazine grid — featured pieces span larger */
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4">
          {list.map((p) => (
            <div key={p.slug} className={p.feature ? "col-span-2" : "col-span-1"}>
              <ProductCard
                product={p}
                ratio={p.feature ? "aspect-[4/5]" : "aspect-[3/4]"}
              />
            </div>
          ))}
        </div>
      )}

      {/* footer line */}
      <div className="mt-20 border-t border-line pt-10 text-center">
        <p className="font-script text-2xl text-white">More to come</p>
        <Link
          href="/lookbook"
          className="mt-3 inline-block text-[12px] uppercase tracking-[0.2em] text-white/60 hover:text-white"
        >
          View the Lookbook →
        </Link>
      </div>
    </div>
  );
}
