import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { signOutCustomer } from "@/lib/auth-actions";
import { formatPKR } from "@/lib/products";

export const metadata = { title: "Account — Osmium" };
export const revalidate = 0;

type Item = { name: string; size: string; qty: number; price: number };

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Order history: fetched server-side with the service role, filtered to the
  // signed-in user's own email. The filter is enforced by the server from the
  // authenticated session, so a customer can only ever see their own orders.
  const admin = createAdminClient();
  const { data: orders } = await admin
    .from("orders")
    .select("order_number,created_at,items,total,status")
    .eq("email", user.email)
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-4xl uppercase text-white">Account</h1>
          <p className="mt-1 text-sm text-muted-fg">{user.email}</p>
        </div>
        <form action={signOutCustomer}>
          <button className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
            Sign Out
          </button>
        </form>
      </div>

      <h2 className="mt-12 mb-4 text-[12px] uppercase tracking-[0.15em] text-muted-fg">
        Order History
      </h2>

      {!orders || orders.length === 0 ? (
        <p className="text-sm text-muted-fg">
          No orders yet. When you place an order with this email, it will appear here.
        </p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.order_number} className="border border-line p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-white">{o.order_number}</span>
                <span className="text-[12px] text-muted-fg">
                  {new Date(o.created_at).toLocaleDateString("en-PK")}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-white/60">
                  {o.status}
                </span>
              </div>
              <ul className="mt-3 border-t border-line pt-3 text-[13px] text-white/70">
                {(o.items as Item[]).map((it, i) => (
                  <li key={i} className="flex justify-between py-0.5">
                    <span>
                      {it.name} · {it.size} × {it.qty}
                    </span>
                    <span>{formatPKR(it.price * it.qty)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-line pt-3 text-right text-sm text-white">
                Total {formatPKR(o.total)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
