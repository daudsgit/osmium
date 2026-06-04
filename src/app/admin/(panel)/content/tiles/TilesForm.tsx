"use client";

import { useActionState } from "react";
import { saveTiles, type SaveState } from "@/lib/content-actions";
import ImageField from "../ImageField";

export default function TilesForm({
  tiles,
  positions,
}: {
  tiles: { label: string; image: string }[];
  positions: Record<string, string>;
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveTiles, {});
  const byLabel = (l: string) => tiles.find((t) => t.label === l)?.image;
  const labels = ["Outerwear", "Knitwear", "Shirts", "Pants"];

  return (
    <form action={action} className="mx-auto max-w-2xl">
      <h1 className="font-display text-4xl uppercase text-white">Category Tiles</h1>
      <p className="mt-1 text-sm text-muted-fg">
        The four images in the homepage category row. Leave a picker empty to keep the current photo.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-6">
        {labels.map((l) => (
          <ImageField key={l} name={`tile_${l}`} label={l} current={byLabel(l)} pos={positions?.[`tile_${l}`]} />
        ))}
      </div>

      {state.error && <p className="mt-6 text-sm text-sale">{state.error}</p>}

      <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
        <button
          type="submit"
          disabled={pending}
          className="bg-white px-8 py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save Tiles"}
        </button>
        <a href="/admin/content" className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
          Cancel
        </a>
      </div>
    </form>
  );
}
