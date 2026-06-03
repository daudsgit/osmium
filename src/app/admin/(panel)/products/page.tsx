import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatPKR } from "@/lib/products";
import DeleteButton from "./DeleteButton";

export const revalidate = 0;

export default async function AdminProducts() {
  const admin = createAdminClient();
  const { data: products } = await admin
    .from("products")
    .select("id,slug,name,price,gender,category,image,active,sold_out")
    .order("sort", { ascending: true });

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-4xl uppercase text-white">Products</h1>
        <Link
          href="/admin/products/new"
          className="bg-white px-6 py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85"
        >
          + Add Product
        </Link>
      </div>

      <div className="divide-y divide-line border border-line">
        {(products ?? []).map((p) => (
          <div key={p.id} className="flex items-center gap-4 px-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" className="h-14 w-12 flex-shrink-0 object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-white">{p.name}</p>
              <p className="text-[12px] text-muted-fg">
                {p.gender} · {p.category}
                {!p.active && " · Hidden"}
                {p.sold_out && " · Sold out"}
              </p>
            </div>
            <span className="text-sm text-white/80">{formatPKR(p.price)}</span>
            <Link
              href={`/admin/products/${p.id}`}
              className="text-[12px] uppercase tracking-wider text-white/60 hover:text-white"
            >
              Edit
            </Link>
            <DeleteButton id={p.id} name={p.name} />
          </div>
        ))}
        {(!products || products.length === 0) && (
          <p className="px-4 py-8 text-center text-sm text-muted-fg">No products yet.</p>
        )}
      </div>
    </div>
  );
}
