import "server-only";
import { Resend } from "resend";
import { formatPKR } from "@/lib/products";

type OrderEmail = {
  orderNumber: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  notes?: string;
  items: { name: string; size: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
  total: number;
};

// Sends an order alert to the store owner. Fails safe: if Resend isn't
// configured or the send errors, it logs and returns — never throws, so a
// notification problem can never block an order from being placed.
export async function sendOrderNotification(order: OrderEmail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL;
  if (!key || !to) return; // not configured yet

  try {
    const resend = new Resend(key);
    const rows = order.items
      .map(
        (i) =>
          `<tr><td style="padding:4px 8px">${i.name} · ${i.size} × ${i.qty}</td><td style="padding:4px 8px;text-align:right">${formatPKR(
            i.price * i.qty
          )}</td></tr>`
      )
      .join("");

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:560px">
        <h2 style="letter-spacing:2px">NEW ORDER — ${order.orderNumber}</h2>
        <p><b>${order.name}</b><br/>${order.phone}${order.email ? `<br/>${order.email}` : ""}</p>
        <p>${order.address}, ${order.city}</p>
        ${order.notes ? `<p><i>Note: ${order.notes}</i></p>` : ""}
        <table style="width:100%;border-collapse:collapse;border-top:1px solid #ddd;border-bottom:1px solid #ddd;margin:12px 0">${rows}</table>
        <p>Subtotal: ${formatPKR(order.subtotal)}<br/>
        Shipping: ${order.shipping === 0 ? "Free" : formatPKR(order.shipping)}<br/>
        <b>Total: ${formatPKR(order.total)}</b> — Cash on Delivery</p>
        <p style="color:#888;font-size:12px">Manage in your admin → Orders.</p>
      </div>`;

    await resend.emails.send({
      from: "Osmium Orders <onboarding@resend.dev>",
      to,
      subject: `New order ${order.orderNumber} · ${formatPKR(order.total)} · ${order.city}`,
      html,
    });
  } catch (e) {
    console.error("Order email failed:", (e as Error).message);
  }
}
