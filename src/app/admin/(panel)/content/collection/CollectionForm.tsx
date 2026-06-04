"use client";

import { useActionState } from "react";
import { saveCollectionBanners, type SaveState } from "@/lib/content-actions";
import ImageField from "../ImageField";

export default function CollectionForm({
  banners,
  positions,
}: {
  banners: Record<string, { left: string; right: string }>;
  positions: Record<string, string>;
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(
    saveCollectionBanners,
    {}
  );
  const keys = ["All", "Outerwear", "Knitwear", "Shirts", "Pants"];

  return (
    <form action={action} className="mx-auto max-w-2xl">
      <h1 className="font-display text-4xl uppercase text-white">Collection Banners</h1>
      <p className="mt-1 text-sm leading-relaxed text-muted-fg">
        The banner at the top of each Collection category uses{" "}
        <span className="text-white">two portrait photos side by side</span> — this
        keeps them sharp on desktop. Portrait images work best (taller than wide).
        For best quality use photos at least ~1200px wide; download full-resolution
        from Unsplash or Pexels. Leave a picker empty to keep the current photo.
      </p>

      <div className="mt-8 space-y-8">
        {keys.map((k) => (
          <div key={k} className="border-t border-line pt-6">
            <h2 className="mb-3 text-[12px] uppercase tracking-[0.15em] text-white">{k}</h2>
            <div className="grid grid-cols-2 gap-4">
              <ImageField name={`banner_${k}_left`} label="Left photo" current={banners[k]?.left} pos={positions?.[`banner_${k}_left`]} />
              <ImageField name={`banner_${k}_right`} label="Right photo" current={banners[k]?.right} pos={positions?.[`banner_${k}_right`]} />
            </div>
          </div>
        ))}
      </div>

      {state.error && <p className="mt-6 text-sm text-sale">{state.error}</p>}

      <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
        <button
          type="submit"
          disabled={pending}
          className="bg-white px-8 py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save Banners"}
        </button>
        <a href="/admin/content" className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
          Cancel
        </a>
      </div>
    </form>
  );
}
