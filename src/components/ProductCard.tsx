import Link from "next/link";
import { Product, formatPKR } from "@/lib/products";
import QuickAdd from "./QuickAdd";

export default function ProductCard({
  product,
  ratio = "aspect-[3/4]",
}: {
  product: Product;
  ratio?: string;
}) {
  const onSale = !!product.compareAt && product.compareAt > product.price;

  return (
    <div className="group">
      <div className={`relative ${ratio} overflow-hidden bg-surface`}>
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
          {product.hoverImage && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={product.hoverImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
              loading="lazy"
              aria-hidden
            />
          )}
        </Link>

        {onSale && (
          <span className="absolute left-3 top-3 z-10 border border-sale px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-sale">
            Sale
          </span>
        )}
        {product.soldOut && (
          <span className="absolute left-3 top-3 z-10 bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-white/70 backdrop-blur">
            Sold out
          </span>
        )}

        <QuickAdd product={product} />
      </div>

      <Link href={`/product/${product.slug}`} className="mt-3 block">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[13px] tracking-wide text-white">
              {product.name}
            </h3>
            <p className="mt-0.5 text-[12px] text-muted-fg">{product.colorway}</p>
          </div>
          <div className="whitespace-nowrap text-right text-[13px]">
            <span className={onSale ? "text-sale" : "text-white/85"}>
              {formatPKR(product.price)}
            </span>
            {onSale && (
              <span className="ml-2 text-white/30 line-through">
                {formatPKR(product.compareAt!)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
