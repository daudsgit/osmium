import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { sendOrderNotification, sendCustomerConfirmation } from "@/lib/email";

const FREE_SHIPPING_THRESHOLD = 15000;
const FLAT_SHIPPING = 300;

type IncomingItem = { slug: string; size: string; qty: number };

export async function POST(req: Request) {
  let body: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    city?: string;
    postal?: string;
    notes?: string;
    items?: IncomingItem[];
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, phone, address, city } = body;
  const items = Array.isArray(body.items) ? body.items : [];

  if (!name || !phone || !address || !city) {
    return NextResponse.json(
      { error: "Please fill in name, phone, address and city." },
      { status: 400 }
    );
  }
  if (items.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const supabase = createAdminClient();

  // If the customer is signed in, tie the order to their account email so it
  // shows in their order history (overrides any typed email).
  const sessionClient = await createClient();
  const {
    data: { user },
  } = await sessionClient.auth.getUser();
  const customerEmail = user?.email || body.email || null;

  // Authoritative pricing: look up each product from the DB.
  const slugs = [...new Set(items.map((i) => i.slug))];
  const { data: products, error: prodErr } = await supabase
    .from("products")
    .select("slug,name,price,image,sold_out,active")
    .in("slug", slugs);

  if (prodErr) {
    return NextResponse.json({ error: "Could not verify products." }, { status: 500 });
  }

  const bySlug = new Map((products ?? []).map((p) => [p.slug, p]));

  const lineItems = [];
  for (const it of items) {
    const p = bySlug.get(it.slug);
    if (!p || !p.active || p.sold_out) {
      return NextResponse.json(
        { error: `"${it.slug}" is no longer available.` },
        { status: 409 }
      );
    }
    const qty = Math.max(1, Math.min(20, Math.floor(Number(it.qty) || 1)));
    lineItems.push({
      slug: p.slug,
      name: p.name,
      image: p.image,
      size: String(it.size || ""),
      qty,
      price: p.price,
    });
  }

  const subtotal = lineItems.reduce((n, i) => n + i.price * i.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = subtotal + shipping;

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .insert({
      customer_name: name,
      phone,
      email: customerEmail,
      address,
      city,
      postal_code: body.postal || null,
      notes: body.notes || null,
      payment_method: "COD",
      items: lineItems,
      subtotal,
      shipping,
      total,
    })
    .select("order_number")
    .single();

  if (orderErr || !order) {
    return NextResponse.json({ error: "Could not place order. Try again." }, { status: 500 });
  }

  // Email (fail-safe: never blocks the order). Owner alert + customer receipt.
  const emailPayload = {
    orderNumber: order.order_number,
    name,
    phone,
    email: customerEmail || undefined,
    address,
    city,
    notes: body.notes,
    items: lineItems,
    subtotal,
    shipping,
    total,
  };
  await Promise.allSettled([
    sendOrderNotification(emailPayload),
    sendCustomerConfirmation(emailPayload),
  ]);

  return NextResponse.json({ orderNumber: order.order_number, total });
}
