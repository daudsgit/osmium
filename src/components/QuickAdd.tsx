"use client";

import { useCart } from "@/lib/cart";
import { Product } from "@/lib/products";

export default function QuickAdd({ product }: { product: Product }) {
  const { add } = useCart();

  if (product.soldOut) return null;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        add({
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          size: product.sizes[0],
        });
      }}
      aria-label={`Quick add ${product.name}`}
      className="absolute bottom-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/50 text-lg leading-none text-white opacity-0 backdrop-blur transition-all duration-300 hover:bg-white hover:text-black group-hover:opacity-100"
    >
      +
    </button>
  );
}
