"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const sizes = ["XS", "S", "M", "L", "XL"];
const sortOptions: { value: string; label: string }[] = [
  { value: "", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function FilterBar({ count }: { count: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const [sortOpen, setSortOpen] = useState(false);

  const gender = params.get("gender");
  const activeSize = params.get("size");
  const activeSort = params.get("sort") || "";

  // Build a /shop URL with one param toggled, preserving the rest.
  function go(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value === null || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.push(`/shop${qs ? `?${qs}` : ""}`);
  }

  const sortLabel =
    sortOptions.find((o) => o.value === activeSort)?.label || "Featured";

  return (
    <div className="flex flex-col gap-4 border-y border-line py-4 text-[12px] uppercase tracking-[0.12em] text-white/70 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-5">
        <span>{count} Items</span>
        <div className="relative">
          <button
            onClick={() => setSortOpen((o) => !o)}
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <span className="text-base leading-none">⇅</span> {sortLabel}
          </button>
          {sortOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
              <div className="absolute left-0 top-full z-20 mt-2 w-52 border border-line bg-surface py-1">
                {sortOptions.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => {
                      setSortOpen(false);
                      go("sort", o.value || null);
                    }}
                    className={`block w-full px-4 py-2 text-left text-[12px] tracking-[0.1em] transition-colors hover:bg-white/5 ${
                      o.value === activeSort ? "text-white" : "text-white/60"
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
        <button
          onClick={() => go("gender", "Men")}
          className={gender === "Men" ? "text-white" : "text-white/40 hover:text-white"}
        >
          Men
        </button>
        <button
          onClick={() => go("gender", "Women")}
          className={gender === "Women" ? "text-white" : "text-white/40 hover:text-white"}
        >
          Women
        </button>
      </div>

      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => go("size", s)}
            className={`flex h-9 min-w-9 items-center justify-center border px-2 transition-colors ${
              activeSize === s
                ? "border-white bg-white text-black"
                : "border-line text-white/70 hover:border-white hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
