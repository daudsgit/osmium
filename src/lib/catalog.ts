import "server-only";
import { createClient } from "@supabase/supabase-js";
import { Product, Gender, mapRow } from "./products";

// Lightweight server-side read client (public key, RLS = public read of active products).
function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}

export async function getProducts(opts?: {
  gender?: Gender;
  category?: string;
  saleOnly?: boolean;
  size?: string;
  sort?: string;
  limit?: number;
}): Promise<Product[]> {
  let q = db().from("products").select("*").eq("active", true);

  if (opts?.gender) q = q.eq("gender", opts.gender);
  if (opts?.category && opts.category !== "All") q = q.eq("category", opts.category);
  if (opts?.size) q = q.contains("sizes", [opts.size]);

  // sorting
  switch (opts?.sort) {
    case "price-asc":
      q = q.order("price", { ascending: true });
      break;
    case "price-desc":
      q = q.order("price", { ascending: false });
      break;
    case "newest":
      q = q.order("created_at", { ascending: false });
      break;
    default:
      q = q.order("sort", { ascending: true });
  }

  if (opts?.limit) q = q.limit(opts.limit);

  const { data, error } = await q;
  if (error) {
    console.error("getProducts error:", error.message);
    return [];
  }
  let rows = (data ?? []).map(mapRow);
  if (opts?.saleOnly) rows = rows.filter((p) => p.compareAt && p.compareAt > p.price);
  return rows;
}

export async function getProduct(slug: string): Promise<Product | null> {
  const { data, error } = await db()
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapRow(data);
}

export async function getRelated(product: Product): Promise<Product[]> {
  const { data } = await db()
    .from("products")
    .select("*")
    .eq("active", true)
    .eq("gender", product.gender)
    .neq("slug", product.slug)
    .limit(8);
  const rows = (data ?? []).map(mapRow);
  const sameCat = rows.filter((p) => p.category === product.category);
  return (sameCat.length ? sameCat : rows).slice(0, 4);
}
