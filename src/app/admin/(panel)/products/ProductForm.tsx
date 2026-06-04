"use client";

import { useActionState, useState } from "react";
import { saveProduct, type SaveState } from "@/lib/admin-actions";
import { compressInputFile } from "@/lib/image-compress";

type Row = {
  id?: string;
  slug?: string;
  name?: string;
  price?: number;
  compare_at?: number | null;
  gender?: string;
  category?: string;
  colorway?: string;
  description?: string;
  sizes?: string[];
  image?: string;
  hover_image?: string | null;
  drop?: string;
  sold_out?: boolean;
  featured?: boolean;
  active?: boolean;
  sort?: number;
};

const input =
  "w-full border border-line bg-transparent px-3 py-2.5 text-sm text-white placeholder-white/35 outline-none focus:border-white/60";
const label = "mb-1 block text-[11px] uppercase tracking-[0.12em] text-muted-fg";

export default function ProductForm({ product }: { product?: Row }) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(
    saveProduct,
    {}
  );
  const [imgPreview, setImgPreview] = useState(product?.image || "");
  const [hoverPreview, setHoverPreview] = useState(product?.hover_image || "");

  return (
    <form action={formAction} className="mx-auto max-w-2xl">
      <h1 className="font-display mb-8 text-4xl uppercase text-white">
        {product?.id ? "Edit Product" : "New Product"}
      </h1>

      <input type="hidden" name="id" defaultValue={product?.id || ""} />
      <input type="hidden" name="image" defaultValue={product?.image || ""} />
      <input type="hidden" name="hover_image" defaultValue={product?.hover_image || ""} />

      <div className="space-y-5">
        <div>
          <label className={label}>Name *</label>
          <input name="name" defaultValue={product?.name || ""} className={input} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Slug (optional)</label>
            <input name="slug" defaultValue={product?.slug || ""} placeholder="auto from name" className={input} />
          </div>
          <div>
            <label className={label}>Drop label</label>
            <input name="drop" defaultValue={product?.drop || "VOL. 04"} className={input} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Price (PKR) *</label>
            <input name="price" type="number" defaultValue={product?.price ?? ""} className={input} required />
          </div>
          <div>
            <label className={label}>Compare-at (sale)</label>
            <input name="compare_at" type="number" defaultValue={product?.compare_at ?? ""} placeholder="optional" className={input} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Gender</label>
            <select name="gender" defaultValue={product?.gender || "Men"} className={input}>
              <option>Men</option>
              <option>Women</option>
            </select>
          </div>
          <div>
            <label className={label}>Category</label>
            <select name="category" defaultValue={product?.category || "Outerwear"} className={input}>
              <option>Outerwear</option>
              <option>Knitwear</option>
              <option>Shirts</option>
              <option>Pants</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Colorway</label>
            <input name="colorway" defaultValue={product?.colorway || ""} className={input} />
          </div>
          <div>
            <label className={label}>Sort order</label>
            <input name="sort" type="number" defaultValue={product?.sort ?? 0} className={input} />
          </div>
        </div>

        <div>
          <label className={label}>Sizes (comma separated)</label>
          <input name="sizes" defaultValue={(product?.sizes || []).join(", ")} placeholder="S, M, L, XL" className={input} />
        </div>

        <div>
          <label className={label}>Description</label>
          <textarea name="description" defaultValue={product?.description || ""} rows={3} className={input} />
        </div>

        {/* images */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={label}>Main image {product?.id ? "(leave empty to keep)" : "*"}</label>
            {imgPreview && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={imgPreview} alt="" className="mb-2 h-32 w-full object-cover" />
            )}
            <input
              name="imageFile"
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const input = e.target;
                const f = input.files?.[0];
                if (f) setImgPreview(await compressInputFile(input, f));
              }}
              className="text-[12px] text-white/70 file:mr-3 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-[11px] file:uppercase file:tracking-wider file:text-white"
            />
          </div>
          <div>
            <label className={label}>Hover image (optional)</label>
            {hoverPreview && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={hoverPreview} alt="" className="mb-2 h-32 w-full object-cover" />
            )}
            <input
              name="hoverFile"
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const input = e.target;
                const f = input.files?.[0];
                if (f) setHoverPreview(await compressInputFile(input, f));
              }}
              className="text-[12px] text-white/70 file:mr-3 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-[11px] file:uppercase file:tracking-wider file:text-white"
            />
          </div>
        </div>

        {/* flags */}
        <div className="flex flex-wrap gap-6 border-y border-line py-4 text-sm text-white/80">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="active" defaultChecked={product?.active ?? true} /> Active (visible)
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} /> Featured (large tile)
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="sold_out" defaultChecked={product?.sold_out ?? false} /> Sold out
          </label>
        </div>

        {state.error && <p className="text-sm text-sale">{state.error}</p>}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={pending}
            className="bg-white px-8 py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {pending ? "Saving…" : "Save Product"}
          </button>
          <a href="/admin/products" className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
            Cancel
          </a>
        </div>
      </div>
    </form>
  );
}
