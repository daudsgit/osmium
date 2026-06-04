"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { Product } from "@/lib/products";

export default function QuickAdd({ product }: { product: Product }) {
  const { add } = useCart();
  const [open, setOpen] = useState(false);

  if (product.soldOut) return null;

  function pick(size: string) {
    add({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
    });
    setOpen(false);
  }

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        aria-label={open ? "Close size picker" : `Quick add ${product.name}`}
        className={`absolute bottom-3 right-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/60 text-lg leading-none text-white backdrop-blur transition-all duration-300 hover:bg-white hover:text-black ${
          open ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        {open ? "×" : "+"}
      </button>

      {open && (
        <div
          onClick={(e) => e.preventDefault()}
          className="absolute inset-x-0 bottom-0 z-20 bg-black/85 px-3 py-3 backdrop-blur"
        >
          <p className="mb-2 text-[10px] uppercase tracking-[0.15em] text-white/60">
            Select size
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  pick(s);
                }}
                className="border border-white/30 px-3 py-1 text-[11px] text-white transition-colors hover:bg-white hover:text-black"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
