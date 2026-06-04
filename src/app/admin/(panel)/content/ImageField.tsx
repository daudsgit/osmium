"use client";

import { useState } from "react";
import { compressInputFile } from "@/lib/image-compress";

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

function dot(position: string): { x: number; y: number } {
  const m = position.match(/(\d+(?:\.\d+)?)%\s+(\d+(?:\.\d+)?)%/);
  if (m) return { x: +m[1], y: +m[2] };
  return { x: 50, y: 50 }; // "center" etc.
}

// Image picker + click-to-set focal point. Outputs:
//  - {name}        : file input (new upload)
//  - {name}_current: existing url (preserved if no new upload)
//  - {name}_pos    : object-position string, e.g. "50% 30%"
export default function ImageField({
  name,
  label,
  current,
  pos = "center",
}: {
  name: string;
  label: string;
  current?: string;
  pos?: string;
}) {
  const [preview, setPreview] = useState(current || "");
  const [position, setPosition] = useState(pos || "center");
  const d = dot(position);

  function setFocal(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = clamp(((e.clientX - r.left) / r.width) * 100);
    const y = clamp(((e.clientY - r.top) / r.height) * 100);
    setPosition(`${x}% ${y}%`);
  }

  return (
    <div>
      <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-muted-fg">{label}</p>
      <input type="hidden" name={`${name}_current`} value={current || ""} />
      <input type="hidden" name={`${name}_pos`} value={position} />

      <div className="flex items-start gap-3">
        {preview ? (
          <div
            onClick={setFocal}
            title="Click to set focal point"
            className="relative h-28 w-24 flex-shrink-0 cursor-crosshair overflow-hidden border border-line"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: position }}
            />
            <span
              className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
              style={{ left: `${d.x}%`, top: `${d.y}%`, boxShadow: "0 0 0 2px rgba(0,0,0,.5)" }}
            />
          </div>
        ) : (
          <div className="flex h-28 w-24 flex-shrink-0 items-center justify-center border border-line text-[10px] text-white/30">
            none
          </div>
        )}

        <div className="flex flex-col gap-2">
          <input
            name={name}
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const input = e.target;
              const f = input.files?.[0];
              if (f) setPreview(await compressInputFile(input, f));
            }}
            className="text-[12px] text-white/70 file:mr-3 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-[11px] file:uppercase file:tracking-wider file:text-white"
          />
          {preview && (
            <div className="flex items-center gap-3 text-[11px] text-white/40">
              <span>Click photo to set what stays in view</span>
              <button
                type="button"
                onClick={() => setPosition("center")}
                className="uppercase tracking-wider text-white/60 hover:text-white"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
