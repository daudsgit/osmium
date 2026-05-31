"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { Product } from "@/lib/products";

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const disabled = product.soldOut;

  function handleAdd() {
    if (!size) {
      setError(true);
      return;
    }
    add({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
    });
  }

  return (
    <div>
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[12px] uppercase tracking-[0.15em] text-muted-fg">
            Select Size
          </span>
          {error && !size && (
            <span className="text-[12px] text-sale">Please select a size</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => {
                setSize(s);
                setError(false);
              }}
              className={`min-w-12 border px-4 py-3 text-[13px] transition-colors ${
                size === s
                  ? "border-white bg-white text-black"
                  : "border-line text-white/80 hover:border-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleAdd}
        disabled={disabled}
        className={`w-full py-4 text-[12px] uppercase tracking-[0.2em] transition-opacity ${
          disabled
            ? "cursor-not-allowed bg-white/10 text-white/30"
            : "bg-white text-black hover:opacity-85"
        }`}
      >
        {disabled ? "Sold Out" : "Add to Bag"}
      </button>
    </div>
  );
}
