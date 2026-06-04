"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { formatPKR } from "@/lib/products";
import { createClient } from "@/lib/supabase/client";

const FREE_SHIPPING_THRESHOLD = 15000;
const FLAT_SHIPPING = 300;

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postal: "",
    notes: "",
  });

  // Prefill from the signed-in customer's saved profile + default address.
  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => {
        const u = data.user;
        if (!u) return;
        const meta = (u.user_metadata || {}) as {
          name?: string;
          addresses?: {
            line: string;
            city: string;
            postal?: string;
            phone?: string;
            isDefault?: boolean;
          }[];
        };
        const list = meta.addresses || [];
        const def = list.find((a) => a.isDefault) || list[0];
        setForm((f) => ({
          ...f,
          email: u.email || f.email,
          name: meta.name || f.name,
          address: def?.line || f.address,
          city: def?.city || f.city,
          postal: def?.postal || f.postal,
          phone: def?.phone || f.phone,
        }));
      });
  }, []);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;

  function set(k: keyof typeof form, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ slug: i.slug, size: i.size, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setSubmitting(false);
        return;
      }
      // Save details to the customer's profile for next time (if signed in).
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const meta = (user.user_metadata || {}) as {
            name?: string;
            addresses?: {
              id: string;
              line: string;
              city: string;
              postal?: string;
              phone?: string;
              isDefault?: boolean;
            }[];
          };
          const addresses = meta.addresses || [];
          const exists = addresses.some(
            (a) => a.line === form.address && a.city === form.city
          );
          const nextAddresses = exists
            ? addresses
            : [
                ...addresses,
                {
                  id: crypto.randomUUID(),
                  line: form.address,
                  city: form.city,
                  postal: form.postal,
                  phone: form.phone,
                  isDefault: addresses.length === 0,
                },
              ];
          await supabase.auth.updateUser({
            data: { name: form.name || meta.name, addresses: nextAddresses },
          });
        }
      } catch {
        /* non-blocking */
      }
      clear();
      router.push(`/checkout/success?order=${encodeURIComponent(data.orderNumber)}`);
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-5 py-32 text-center">
        <p className="font-script text-3xl text-white">Your bag is empty</p>
        <Link
          href="/shop"
          className="mt-6 inline-block border border-line px-10 py-3 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const inputCls =
    "w-full border border-line bg-transparent px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/60";

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <h1 className="font-display mb-10 text-4xl uppercase text-white sm:text-5xl">
        Checkout
      </h1>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
        {/* form */}
        <form onSubmit={placeOrder} className="space-y-8">
          <section>
            <h2 className="mb-4 text-[12px] uppercase tracking-[0.15em] text-muted-fg">
              Delivery Details
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required placeholder="Full name *" value={form.name} onChange={(e) => set("name", e.target.value)} className={`${inputCls} sm:col-span-2`} />
              <input required placeholder="Phone number *" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} inputMode="tel" />
              <input placeholder="Email (optional)" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} type="email" />
              <input required placeholder="Address *" value={form.address} onChange={(e) => set("address", e.target.value)} className={`${inputCls} sm:col-span-2`} />
              <input required placeholder="City *" value={form.city} onChange={(e) => set("city", e.target.value)} className={inputCls} />
              <input placeholder="Postal code (optional)" value={form.postal} onChange={(e) => set("postal", e.target.value)} className={inputCls} />
              <textarea placeholder="Order notes (optional)" value={form.notes} onChange={(e) => set("notes", e.target.value)} className={`${inputCls} sm:col-span-2`} rows={3} />
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-[12px] uppercase tracking-[0.15em] text-muted-fg">
              Payment
            </h2>
            <div className="flex items-center gap-3 border border-white/60 px-4 py-4">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <div>
                <p className="text-sm text-white">Cash on Delivery</p>
                <p className="text-[12px] text-muted-fg">Pay in cash when your order arrives.</p>
              </div>
            </div>
          </section>

          {error && (
            <p className="border border-sale/60 bg-sale/10 px-4 py-3 text-sm text-sale">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-white py-4 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {submitting ? "Placing Order…" : `Place Order · ${formatPKR(total)}`}
          </button>
        </form>

        {/* summary */}
        <aside className="h-fit border border-line p-6">
          <h2 className="mb-5 text-[12px] uppercase tracking-[0.15em] text-muted-fg">
            Order Summary
          </h2>
          <ul className="space-y-4">
            {items.map((it) => (
              <li key={`${it.slug}-${it.size}`} className="flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt={it.name} className="h-20 w-16 flex-shrink-0 object-cover" />
                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-[13px] text-white">{it.name}</p>
                  <p className="text-[12px] text-muted-fg">Size {it.size} · Qty {it.qty}</p>
                </div>
                <p className="self-center text-[13px] text-white/80">{formatPKR(it.price * it.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2 border-t border-line pt-4 text-[13px]">
            <div className="flex justify-between text-muted-fg">
              <span>Subtotal</span>
              <span className="text-white/80">{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-fg">
              <span>Shipping</span>
              <span className="text-white/80">{shipping === 0 ? "Free" : formatPKR(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-white">
              <span className="uppercase tracking-[0.12em]">Total</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
