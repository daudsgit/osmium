import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("q") || "";
  // strip characters that have meaning in PostgREST filter strings
  const q = raw.trim().replace(/[%,()*]/g, "").slice(0, 50);
  if (q.length < 1) return NextResponse.json({ results: [] });

  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );

  const { data } = await db
    .from("products")
    .select("slug,name,price,image,gender,category")
    .eq("active", true)
    .or(`name.ilike.%${q}%,category.ilike.%${q}%,colorway.ilike.%${q}%`)
    .order("sort", { ascending: true })
    .limit(6);

  return NextResponse.json({ results: data ?? [] });
}
