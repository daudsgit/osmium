"use client";

import { useActionState, useTransition } from "react";
import {
  addLookbookImages,
  removeLookbookImage,
  type SaveState,
} from "@/lib/content-actions";
import { compressInputFiles } from "@/lib/image-compress";

export default function LookbookManager({ images }: { images: string[] }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(
    addLookbookImages,
    {}
  );
  const [removing, startRemove] = useTransition();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-4xl uppercase text-white">Lookbook</h1>
      <p className="mt-1 text-sm text-muted-fg">
        Add or remove the images in your lookbook gallery.
      </p>

      {/* add */}
      <form action={action} className="mt-8 border border-line p-5">
        <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-muted-fg">
          Add images
        </p>
        <input
          name="images"
          type="file"
          accept="image/*"
          multiple
          onChange={async (e) => {
            await compressInputFiles(e.target);
          }}
          className="text-[12px] text-white/70 file:mr-3 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-[11px] file:uppercase file:tracking-wider file:text-white"
        />
        {state.error && <p className="mt-3 text-sm text-sale">{state.error}</p>}
        <div className="mt-4">
          <button
            type="submit"
            disabled={pending}
            className="bg-white px-6 py-2.5 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {pending ? "Uploading…" : "Upload"}
          </button>
        </div>
      </form>

      {/* existing */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((url) => (
          <div key={url} className="group relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className="aspect-[3/4] w-full object-cover" />
            <button
              disabled={removing}
              onClick={() => {
                if (confirm("Remove this image from the lookbook?")) {
                  startRemove(() => removeLookbookImage(url));
                }
              }}
              className="absolute right-2 top-2 bg-black/70 px-2 py-1 text-[10px] uppercase tracking-wider text-white opacity-0 backdrop-blur transition-opacity hover:bg-sale group-hover:opacity-100 disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      {images.length === 0 && (
        <p className="mt-6 text-sm text-muted-fg">No images yet.</p>
      )}

      <div className="mt-10">
        <a href="/admin/content" className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
          ← Back to Content
        </a>
      </div>
    </div>
  );
}
