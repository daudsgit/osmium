"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Address } from "@/lib/profile";
import { formatPKR } from "@/lib/products";

type Item = { name: string; size: string; qty: number; price: number };
type Order = {
  order_number: string;
  created_at: string;
  items: Item[];
  total: number;
  status: string;
};

const input =
  "w-full border border-line bg-transparent px-3 py-2.5 text-sm text-white placeholder-white/35 outline-none focus:border-white/60";

export default function AccountClient({
  email,
  name: initialName,
  addresses: initialAddresses,
  orders,
}: {
  email: string;
  name: string;
  addresses: Address[];
  orders: Order[];
}) {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState(initialName);
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(initialName);
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [form, setForm] = useState<Address>({
    id: "",
    line: "",
    city: "",
    postal: "",
    phone: "",
    isDefault: false,
  });

  async function persist(nextName: string, nextAddresses: Address[]) {
    setBusy(true);
    setMsg(null);
    const { error } = await supabase.auth.updateUser({
      data: { name: nextName, addresses: nextAddresses },
    });
    setBusy(false);
    if (error) {
      setMsg(error.message);
      return false;
    }
    router.refresh();
    return true;
  }

  async function saveName() {
    if (await persist(nameDraft.trim(), addresses)) {
      setName(nameDraft.trim());
      setEditingName(false);
    }
  }

  async function addAddress() {
    if (!form.line.trim() || !form.city.trim()) {
      setMsg("Address and city are required.");
      return;
    }
    const newAddr: Address = { ...form, id: crypto.randomUUID() };
    let next = [...addresses, newAddr];
    if (newAddr.isDefault) next = next.map((a) => ({ ...a, isDefault: a.id === newAddr.id }));
    if (await persist(name, next)) {
      setAddresses(next);
      setAdding(false);
      setForm({ id: "", line: "", city: "", postal: "", phone: "", isDefault: false });
    }
  }

  async function removeAddress(id: string) {
    const next = addresses.filter((a) => a.id !== id);
    if (await persist(name, next)) setAddresses(next);
  }

  async function makeDefault(id: string) {
    const next = addresses.map((a) => ({ ...a, isDefault: a.id === id }));
    if (await persist(name, next)) setAddresses(next);
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="flex items-start justify-between">
        <h1 className="font-display text-4xl uppercase text-white">Account</h1>
        <button
          onClick={signOut}
          className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white"
        >
          Sign Out
        </button>
      </div>

      {msg && <p className="mt-4 text-sm text-sale">{msg}</p>}

      {/* Profile */}
      <section className="mt-10 border border-line p-6">
        <h2 className="mb-4 text-[12px] uppercase tracking-[0.15em] text-muted-fg">Profile</h2>
        <div className="space-y-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/40">Name</p>
            {editingName ? (
              <div className="mt-1 flex gap-2">
                <input
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  className={input}
                  placeholder="Your name"
                />
                <button
                  onClick={saveName}
                  disabled={busy}
                  className="whitespace-nowrap bg-white px-4 text-[12px] uppercase tracking-wider text-black disabled:opacity-50"
                >
                  Save
                </button>
                <button
                  onClick={() => { setEditingName(false); setNameDraft(name); }}
                  className="text-[12px] uppercase tracking-wider text-white/50 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="mt-1 flex items-center gap-3">
                <span className="text-sm text-white">{name || "—"}</span>
                <button
                  onClick={() => { setEditingName(true); setNameDraft(name); }}
                  className="text-[11px] uppercase tracking-wider text-white/50 hover:text-white"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-white/40">Email</p>
            <p className="mt-1 text-sm text-white">{email}</p>
          </div>
        </div>
      </section>

      {/* Addresses */}
      <section className="mt-6 border border-line p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[12px] uppercase tracking-[0.15em] text-muted-fg">Saved Addresses</h2>
          {!adding && (
            <button
              onClick={() => setAdding(true)}
              className="text-[12px] uppercase tracking-wider text-white/70 hover:text-white"
            >
              + Add
            </button>
          )}
        </div>

        {addresses.length === 0 && !adding && (
          <p className="text-sm text-muted-fg">No saved addresses yet.</p>
        )}

        <div className="space-y-3">
          {addresses.map((a) => (
            <div key={a.id} className="flex items-start justify-between border border-line p-4">
              <div className="text-sm text-white/85">
                <p>{a.line}</p>
                <p className="text-white/55">
                  {a.city}
                  {a.postal ? ` ${a.postal}` : ""}
                  {a.phone ? ` · ${a.phone}` : ""}
                </p>
                {a.isDefault && (
                  <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-white/50">
                    Default
                  </span>
                )}
              </div>
              <div className="flex flex-col items-end gap-1 text-[11px] uppercase tracking-wider">
                {!a.isDefault && (
                  <button onClick={() => makeDefault(a.id)} className="text-white/50 hover:text-white">
                    Set default
                  </button>
                )}
                <button onClick={() => removeAddress(a.id)} className="text-sale/80 hover:text-sale">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {adding && (
          <div className="mt-4 space-y-3 border border-line p-4">
            <input className={input} placeholder="Address" value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <input className={input} placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <input className={input} placeholder="Postal code (optional)" value={form.postal} onChange={(e) => setForm({ ...form, postal: e.target.value })} />
            </div>
            <input className={input} placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <label className="flex items-center gap-2 text-sm text-white/70">
              <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
              Set as default address
            </label>
            <div className="flex gap-3">
              <button onClick={addAddress} disabled={busy} className="bg-white px-6 py-2 text-[12px] uppercase tracking-wider text-black disabled:opacity-50">
                Save Address
              </button>
              <button onClick={() => setAdding(false)} className="text-[12px] uppercase tracking-wider text-white/50 hover:text-white">
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Orders */}
      <section className="mt-6">
        <h2 className="mb-4 text-[12px] uppercase tracking-[0.15em] text-muted-fg">Order History</h2>
        {orders.length === 0 ? (
          <p className="text-sm text-muted-fg">
            No orders yet. Orders placed with {email} will appear here.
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
                  <span className="text-[11px] uppercase tracking-wider text-white/60">{o.status}</span>
                </div>
                <ul className="mt-3 border-t border-line pt-3 text-[13px] text-white/70">
                  {o.items.map((it, i) => (
                    <li key={i} className="flex justify-between py-0.5">
                      <span>{it.name} · {it.size} × {it.qty}</span>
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
      </section>
    </div>
  );
}
