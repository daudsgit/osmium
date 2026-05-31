import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, formatPKR } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product ? `${product.name} — Osmium` : "Osmium" };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const onSale = !!product.compareAt && product.compareAt > product.price;
  const gallery = [product.image, product.hoverImage].filter(Boolean) as string[];
  const related = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        p.gender === product.gender &&
        p.category === product.category
    )
    .slice(0, 4);
  const fallback = products
    .filter((p) => p.slug !== product.slug && p.gender === product.gender)
    .slice(0, 4);
  const youMayLike = related.length ? related : fallback;

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-10 sm:px-8">
      <Link
        href="/shop"
        className="text-[12px] uppercase tracking-[0.12em] text-white/45 hover:text-white"
      >
        ← Back
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* gallery */}
        <div className="grid grid-cols-1 gap-3">
          {gallery.map((src, i) => (
            <div key={i} className="aspect-[3/4] overflow-hidden bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* info */}
        <div className="md:sticky md:top-24 md:self-start">
          <p className="text-[12px] uppercase tracking-[0.18em] text-muted-fg">
            {product.drop} · {product.category}
          </p>
          <h1 className="font-display mt-2 text-3xl leading-tight text-white sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span
              className={`text-lg ${onSale ? "text-sale" : "text-white/85"}`}
            >
              {formatPKR(product.price)}
            </span>
            {onSale && (
              <span className="text-white/35 line-through">
                {formatPKR(product.compareAt!)}
              </span>
            )}
          </div>
          <p className="mt-1 text-[13px] text-muted-fg">{product.colorway}</p>

          <p className="mt-8 max-w-md text-sm leading-relaxed text-white/65">
            {product.description}
          </p>

          <div className="mt-8">
            <AddToCart product={product} />
          </div>

          <ul className="mt-10 space-y-2 border-t border-line pt-6 text-[12px] text-muted-fg">
            <li>Limited volume — no restocks.</li>
            <li>Ships in 2–4 business days across Pakistan.</li>
            <li>Complimentary shipping over PKR 15,000.</li>
          </ul>
        </div>
      </div>

      {youMayLike.length > 0 && (
        <section className="mt-28">
          <h2 className="font-display mb-10 text-center text-3xl uppercase tracking-wide text-white sm:text-4xl">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
            {youMayLike.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
