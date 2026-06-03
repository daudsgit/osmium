"use client";

import { useState } from "react";

// Shows the current image, lets you pick a new one (preview), and carries the
// existing URL in a hidden field so unchanged images are preserved.
export default function ImageField({
  name,
  label,
  current,
}: {
  name: string;
  label: string;
  current?: string;
}) {
  const [preview, setPreview] = useState(current || "");

  return (
    <div>
      <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-muted-fg">{label}</p>
      <div className="flex items-center gap-3">
        {preview ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={preview} alt="" className="h-20 w-16 flex-shrink-0 object-cover" />
        ) : (
          <div className="flex h-20 w-16 flex-shrink-0 items-center justify-center border border-line text-[10px] text-white/30">
            none
          </div>
        )}
        <input type="hidden" name={`${name}_current`} value={current || ""} />
        <input
          name={name}
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setPreview(URL.createObjectURL(f));
          }}
          className="text-[12px] text-white/70 file:mr-3 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-[11px] file:uppercase file:tracking-wider file:text-white"
        />
      </div>
    </div>
  );
}
