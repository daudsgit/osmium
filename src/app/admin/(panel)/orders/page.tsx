import { createAdminClient } from "@/lib/supabase/admin";
import { formatPKR } from "@/lib/products";
import OrderStatus from "./OrderStatus";

export const revalidate = 0;

type Item = { name: string; size: string; qty: number; price: number };

export default async function AdminOrders() {
  const admin = createAdminClient();
  const { data: orders } = await admin
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-display mb-8 text-4xl uppercase text-white">Orders</h1>

      {!orders || orders.length === 0 ? (
        <p className="text-sm text-muted-fg">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="border border-line p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-white">
                    {o.order_number}{" "}
                    <span className="text-[12px] text-muted-fg">
                      · {new Date(o.created_at).toLocaleString("en-PK")}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    {o.customer_name} · {o.phone}
                  </p>
                  <p className="text-[13px] text-muted-fg">
                    {o.address}, {o.city}
                    {o.postal_code ? ` ${o.postal_code}` : ""}
                  </p>
                  {o.notes && (
                    <p className="mt-1 text-[13px] text-white/50">Note: {o.notes}</p>
                  )}
                </div>
                <div className="text-right">
                  <OrderStatus id={o.id} status={o.status} />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-fg">
                    {o.payment_method}
                  </p>
                </div>
              </div>

              <ul className="mt-4 border-t border-line pt-3 text-[13px] text-white/70">
                {(o.items as Item[]).map((it, i) => (
                  <li key={i} className="flex justify-between py-0.5">
                    <span>
                      {it.name} · {it.size} × {it.qty}
                    </span>
                    <span>{formatPKR(it.price * it.qty)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex justify-between border-t border-line pt-3 text-sm">
                <span className="text-muted-fg">
                  Shipping {o.shipping === 0 ? "Free" : formatPKR(o.shipping)}
                </span>
                <span className="text-white">Total {formatPKR(o.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
