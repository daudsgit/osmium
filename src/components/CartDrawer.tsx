"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPKR } from "@/lib/products";

export default function CartDrawer() {
  const { items, isOpen, close, remove, setQty, subtotal } = useCart();

  return (
    <>
      {/* backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-line bg-surface transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-base uppercase tracking-[0.15em] text-white">
            Your Bag ({items.length})
          </h2>
          <button
            onClick={close}
            className="text-[12px] uppercase tracking-[0.12em] text-white/50 hover:text-white"
          >
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="font-display text-2xl uppercase tracking-wide text-white">
              Your bag is empty
            </p>
            <p className="text-sm text-white/55">Browse the collection to begin.</p>
            <button
              onClick={close}
              className="mt-3 border border-white/40 px-8 py-3 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-6">
                {items.map((it) => (
                  <li
                    key={`${it.slug}-${it.size}`}
                    className="flex gap-4 border-b border-line pb-6"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={it.image}
                      alt={it.name}
                      className="h-28 flex-shrink-0 object-cover"
                      style={{ width: "5.5rem" }}
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <p className="text-sm font-medium tracking-wide text-white">
                          {it.name}
                        </p>
                        <button
                          onClick={() => remove(it.slug, it.size)}
                          className="text-[11px] uppercase tracking-wider text-white/50 hover:text-white"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="mt-1 text-[12px] text-white/60">
                        Size {it.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-line">
                          <button
                            onClick={() => setQty(it.slug, it.size, it.qty - 1)}
                            className="px-3 py-1 text-white/60 hover:text-white"
                          >
                            −
                          </button>
                          <span className="px-2 text-[13px] text-white">
                            {it.qty}
                          </span>
                          <button
                            onClick={() => setQty(it.slug, it.size, it.qty + 1)}
                            className="px-3 py-1 text-white/60 hover:text-white"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-[13px] text-white/80">
                          {formatPKR(it.price * it.qty)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line px-6 py-6">
              <div className="mb-5 flex justify-between text-[13px]">
                <span className="uppercase tracking-[0.12em] text-muted-fg">
                  Subtotal
                </span>
                <span className="text-white">{formatPKR(subtotal)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="block w-full bg-white py-4 text-center text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85"
              >
                Checkout
              </Link>
              <p className="mt-3 text-center text-[11px] text-white/35">
                Shipping &amp; taxes calculated at checkout
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
