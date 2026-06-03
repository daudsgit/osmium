"use client";

import { useActionState } from "react";
import { saveCollectionBanners, type SaveState } from "@/lib/content-actions";
import ImageField from "../ImageField";

export default function CollectionForm({
  banners,
}: {
  banners: Record<string, string>;
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(
    saveCollectionBanners,
    {}
  );
  const keys = ["All", "Outerwear", "Knitwear", "Shirts", "Pants"];

  return (
    <form action={action} className="mx-auto max-w-2xl">
      <h1 className="font-display text-4xl uppercase text-white">Collection Banners</h1>
      <p className="mt-1 text-sm text-muted-fg">
        The wide banner shown at the top of the Collection page changes with the
        selected category. Use a high-resolution photo for a crisp look on desktop.
        Leave a picker empty to keep the current photo.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {keys.map((k) => (
          <ImageField key={k} name={`banner_${k}`} label={k} current={banners[k]} />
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
