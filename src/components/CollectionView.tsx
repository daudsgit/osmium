"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Product, Gender } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

type Banner = { left: string; right: string };

const categories = ["All", "Outerwear", "Knitwear", "Shirts", "Pants"];
const sizeChips = ["XS", "S", "M", "L", "XL"];
const sortOptions = [
  { value: "", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function CollectionView({
  allProducts,
  banners,
  positions,
  campaign,
  initial,
}: {
  allProducts: Product[];
  banners: Record<string, Banner>;
  positions: Record<string, string>;
  campaign: { volume: string; name: string };
  initial: { gender?: string; category?: string; size?: string; sort?: string; sale?: boolean };
}) {
  const [gender, setGender] = useState<string>(initial.gender || "");
  const [category, setCategory] = useState<string>(initial.category || "All");
  const [size, setSize] = useState<string>(initial.size || "");
  const [sort, setSort] = useState<string>(initial.sort || "");
  const [saleOnly, setSaleOnly] = useState<boolean>(!!initial.sale);
  const [sortOpen, setSortOpen] = useState(false);

  // keep the URL shareable WITHOUT triggering a navigation/reload
  function syncUrl(next: Partial<{ gender: string; category: string; size: string; sort: string; sale: boolean }>) {
    const merged = { gender, category, size, sort, sale: saleOnly, ...next };
    const p = new URLSearchParams();
    if (merged.gender) p.set("gender", merged.gender);
    if (merged.category && merged.category !== "All") p.set("category", merged.category);
    if (merged.size) p.set("size", merged.size);
    if (merged.sort) p.set("sort", merged.sort);
    if (merged.sale) p.set("sale", "1");
    const qs = p.toString();
    window.history.replaceState(null, "", `/shop${qs ? `?${qs}` : ""}`);
  }

  const list = useMemo(() => {
    let r = allProducts;
    if (gender) r = r.filter((p) => p.gender === (gender as Gender));
    if (category !== "All") r = r.filter((p) => p.category === category);
    if (size) r = r.filter((p) => p.sizes.includes(size));
    if (saleOnly) r = r.filter((p) => p.compareAt && p.compareAt > p.price);
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [allProducts, gender, category, size, sort, saleOnly]);

  const title = saleOnly
    ? "Sale"
    : gender
    ? `${gender}'s Collection`
    : category !== "All"
    ? category
    : "The Collection";

  const bannerKey = !saleOnly && categories.includes(category) ? category : "All";
  const banner = banners[bannerKey] || banners.All;
  const hasTwo = !!banner?.right;
  const sortLabel = sortOptions.find((o) => o.value === sort)?.label || "Featured";

  function toggleSize(s: string) {
    const next = size === s ? "" : s;
    setSize(next);
    syncUrl({ size: next });
  }
  function pickGender(g: string) {
    const next = gender === g ? "" : g;
    setGender(next);
    setSaleOnly(false);
    syncUrl({ gender: next, sale: false });
  }
  function pickCategory(c: string) {
    setCategory(c);
    setSaleOnly(false);
    syncUrl({ category: c, sale: false });
  }
  function pickSort(v: string) {
    setSort(v);
    setSortOpen(false);
    syncUrl({ sort: v });
  }

  return (
    <div className="w-full pb-24">
      {/* banner */}
      <section className="relative h-[44vh] min-h-[300px] overflow-hidden">
        <div className={`grid h-full ${hasTwo ? "grid-cols-2" : "grid-cols-1"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={banner?.left}
            alt={title}
            style={{ objectPosition: positions[`banner_${bannerKey}_left`] || "center" }}
            className="h-full w-full object-cover"
          />
          {hasTwo && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={banner.right}
              alt=""
              style={{ objectPosition: positions[`banner_${bannerKey}_right`] || "center" }}
              className="h-full w-full object-cover"
              aria-hidden
            />
          )}
        </div>
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <p className="font-script text-3xl text-white drop-shadow sm:text-4xl">{campaign.volume}</p>
          <h1 className="font-display mt-1 text-5xl uppercase leading-none text-white drop-shadow sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[12px] uppercase tracking-[0.18em] text-white/75">
            Heavyweight pieces, produced in small volumes. No restocks.
          </p>
        </div>
      </section>

      <div className="px-3 pt-10 sm:px-4">
        {/* category nav */}
        <div className="no-scrollbar flex justify-center gap-6 overflow-x-auto">
          {categories.map((c) => {
            const active = c === category && !saleOnly;
            return (
              <button
                key={c}
                onClick={() => pickCategory(c)}
                className={`whitespace-nowrap pb-1 text-[12px] uppercase tracking-[0.12em] transition-colors ${
                  active ? "border-b border-white text-white" : "text-white/45 hover:text-white"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* filter row */}
        <div className="mt-6 flex flex-col gap-4 border-y border-line py-4 text-[12px] uppercase tracking-[0.12em] text-white/70 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <span>{list.length} Items</span>
            <div className="relative">
              <button onClick={() => setSortOpen((o) => !o)} className="flex items-center gap-2 transition-colors hover:text-white">
                <span className="text-base leading-none">⇅</span> {sortLabel}
              </button>
              {sortOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                  <div className="absolute left-0 top-full z-20 mt-2 w-52 border border-line bg-surface py-1">
                    {sortOptions.map((o) => (
                      <button
                        key={o.value}
                        onClick={() => pickSort(o.value)}
                        className={`block w-full px-4 py-2 text-left text-[12px] tracking-[0.1em] transition-colors hover:bg-white/5 ${
                          o.value === sort ? "text-white" : "text-white/60"
                        }`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => pickGender("Men")} className={gender === "Men" ? "text-white" : "text-white/40 hover:text-white"}>
              Men
            </button>
            <button onClick={() => pickGender("Women")} className={gender === "Women" ? "text-white" : "text-white/40 hover:text-white"}>
              Women
            </button>
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {sizeChips.map((s) => (
              <button
                key={s}
                onClick={() => toggleSize(s)}
                className={`flex h-9 min-w-9 items-center justify-center border px-2 transition-colors ${
                  size === s ? "border-white bg-white text-black" : "border-line text-white/70 hover:border-white hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* grid */}
        {list.length === 0 ? (
          <p className="py-24 text-center text-sm text-muted-fg">Nothing matches these filters.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}

        <div className="mt-20 border-t border-line pt-10 text-center">
          <p className="font-script text-2xl text-white">More to come</p>
          <Link href="/lookbook" className="mt-3 inline-block text-[12px] uppercase tracking-[0.2em] text-white/60 hover:text-white">
            View the Lookbook →
          </Link>
        </div>
      </div>
    </div>
  );
}
