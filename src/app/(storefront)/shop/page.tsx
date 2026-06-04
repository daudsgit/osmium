import Link from "next/link";
import { Gender } from "@/lib/products";
import { getProducts } from "@/lib/catalog";
import { getContent, objPos } from "@/lib/content";
import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";

export const metadata = { title: "Collection — Osmium" };
export const revalidate = 0;

const categories = ["All", "Outerwear", "Knitwear", "Shirts", "Pants"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    sale?: string;
    gender?: string;
    size?: string;
    sort?: string;
  }>;
}) {
  const sp = await searchParams;
  const category = sp.category ?? "All";
  const saleOnly = sp.sale === "1";
  const gender = (sp.gender as Gender) || undefined;
  const size = sp.size || undefined;
  const sort = sp.sort || undefined;

  const [list, content] = await Promise.all([
    getProducts({ gender, category, saleOnly, size, sort }),
    getContent(),
  ]);

  const title = saleOnly
    ? "Sale"
    : gender
    ? `${gender}'s Collection`
    : category !== "All"
    ? category
    : "The Collection";

  const bannerKey = !saleOnly && categories.includes(category) ? category : "All";
  const banner = content.collectionBanners[bannerKey] || content.collectionBanners.All;
  const hasTwo = !!banner.right;

  return (
    <div className="w-full pb-24">
      {/* category banner — two portraits side by side stay crisp on wide screens */}
      <section className="relative h-[44vh] min-h-[300px] overflow-hidden">
        <div className={`grid h-full ${hasTwo ? "grid-cols-2" : "grid-cols-1"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={banner.left}
            alt={title}
            style={{ objectPosition: objPos(content, `banner_${bannerKey}_left`) }}
            className="h-full w-full object-cover"
          />
          {hasTwo && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={banner.right}
              alt=""
              style={{ objectPosition: objPos(content, `banner_${bannerKey}_right`) }}
              className="h-full w-full object-cover"
              aria-hidden
            />
          )}
        </div>
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <p className="font-script text-3xl text-white drop-shadow sm:text-4xl">
            {content.campaign.volume}
          </p>
          <h1 className="font-display mt-1 text-5xl uppercase leading-none text-white drop-shadow sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[12px] uppercase tracking-[0.18em] text-white/75">
            Heavyweight pieces, produced in small volumes. No restocks.
          </p>
        </div>
      </section>

      <div className="px-3 pt-10 sm:px-4">
        {/* category sub-nav */}
        <div className="no-scrollbar flex justify-center gap-6 overflow-x-auto">
          {categories.map((cat) => {
            const active = cat === category && !saleOnly;
            const params = new URLSearchParams();
            if (gender) params.set("gender", gender);
            if (cat !== "All") params.set("category", cat);
            const href = `/shop${params.toString() ? `?${params}` : ""}`;
            return (
              <a
                key={cat}
                href={href}
                className={`whitespace-nowrap pb-1 text-[12px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "border-b border-white text-white"
                    : "text-white/45 hover:text-white"
                }`}
              >
                {cat}
              </a>
            );
          })}
        </div>

        <div className="mt-6">
          <FilterBar count={list.length} />
        </div>

        {list.length === 0 ? (
          <p className="py-24 text-center text-sm text-muted-fg">
            Nothing here yet. Check back for the next volume.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}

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
    </div>
  );
}
