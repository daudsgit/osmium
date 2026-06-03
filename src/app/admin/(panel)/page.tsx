import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatPKR } from "@/lib/products";

export const revalidate = 0;

export default async function AdminHome() {
  const admin = createAdminClient();
  const [{ count: productCount }, { count: orderCount }, { data: recent }] =
    await Promise.all([
      admin.from("products").select("*", { count: "exact", head: true }),
      admin.from("orders").select("*", { count: "exact", head: true }),
      admin
        .from("orders")
        .select("order_number,customer_name,city,total,status,created_at")
        .order("created_at", { ascending: false })
        .limit(6),
    ]);

  const pending =
    (recent ?? []).filter((o) => o.status === "pending").length;

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display mb-8 text-4xl uppercase text-white">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Stat label="Products" value={productCount ?? 0} href="/admin/products" />
        <Stat label="Orders" value={orderCount ?? 0} href="/admin/orders" />
        <Stat label="Pending" value={pending} href="/admin/orders" />
      </div>

      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[12px] uppercase tracking-[0.15em] text-muted-fg">
            Recent Orders
          </h2>
          <Link href="/admin/orders" className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
            View all →
          </Link>
        </div>
        {recent && recent.length > 0 ? (
          <div className="divide-y divide-line border border-line">
            {recent.map((o) => (
              <Link
                key={o.order_number}
                href="/admin/orders"
                className="flex items-center justify-between px-4 py-3 text-sm hover:bg-white/5"
              >
                <span className="text-white">{o.order_number}</span>
                <span className="text-muted-fg">{o.customer_name} · {o.city}</span>
                <span className="text-white/80">{formatPKR(o.total)}</span>
                <span className="text-[11px] uppercase tracking-wider text-white/50">{o.status}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-fg">No orders yet.</p>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="border border-line p-6 transition-colors hover:border-white/40">
      <div className="font-display text-4xl text-white">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted-fg">{label}</div>
    </Link>
  );
}
