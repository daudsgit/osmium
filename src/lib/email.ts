import "server-only";
import { Resend } from "resend";
import { formatPKR } from "@/lib/products";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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

// "From" address. Until a domain is verified on Resend, this must stay
// onboarding@resend.dev (sandbox), which only delivers to the account owner.
// Once a domain is verified, set EMAIL_FROM (e.g. "Osmium <orders@osmium.pk>")
// in the Vercel env and customer emails start delivering to everyone.
const FROM = process.env.EMAIL_FROM || "Osmium <onboarding@resend.dev>";

function itemRows(items: OrderEmail["items"]): string {
  return items
    .map(
      (i) =>
        `<tr><td style="padding:6px 8px;border-bottom:1px solid #eee">${i.name} · ${i.size} × ${i.qty}</td><td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">${formatPKR(
          i.price * i.qty
        )}</td></tr>`
    )
    .join("");
}

function totalsBlock(order: OrderEmail): string {
  return `<p style="margin:12px 0">Subtotal: ${formatPKR(order.subtotal)}<br/>
    Shipping: ${order.shipping === 0 ? "Free" : formatPKR(order.shipping)}<br/>
    <b>Total: ${formatPKR(order.total)}</b> — Cash on Delivery</p>`;
}

// Alert to the store owner. Fail-safe: never throws.
export async function sendOrderNotification(order: OrderEmail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL;
  if (!key || !to) return;

  try {
    const resend = new Resend(key);
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:560px">
        <h2 style="letter-spacing:2px">NEW ORDER · ${order.orderNumber}</h2>
        <p><b>${order.name}</b><br/>${order.phone}${order.email ? `<br/>${order.email}` : ""}</p>
        <p>${order.address}, ${order.city}</p>
        ${order.notes ? `<p><i>Note: ${escapeHtml(order.notes)}</i></p>` : ""}
        <table style="width:100%;border-collapse:collapse;border-top:1px solid #ddd;margin:12px 0">${itemRows(
          order.items
        )}</table>
        ${totalsBlock(order)}
        <p style="color:#888;font-size:12px">Manage in your admin → Orders.</p>
      </div>`;

    await resend.emails.send({
      from: FROM,
      to,
      subject: `New order ${order.orderNumber} · ${formatPKR(order.total)} · ${order.city}`,
      html,
    });
  } catch (e) {
    console.error("Owner order email failed:", (e as Error).message);
  }
}

// Receipt to the customer. Fail-safe: never throws. Requires a verified domain
// to actually deliver to non-owner addresses (Resend sandbox limitation).
export async function sendCustomerConfirmation(order: OrderEmail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !order.email) return;

  try {
    const resend = new Resend(key);
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:560px;color:#111">
        <h1 style="letter-spacing:4px;font-size:22px">OSMIUM</h1>
        <h2 style="font-weight:normal">Thank you for your order, ${order.name}.</h2>
        <p>We've received your order <b>${order.orderNumber}</b> and will confirm it by phone shortly.</p>
        <table style="width:100%;border-collapse:collapse;border-top:1px solid #ddd;margin:16px 0">${itemRows(
          order.items
        )}</table>
        ${totalsBlock(order)}
        <p>Delivery to:<br/>${order.address}, ${order.city}<br/>${order.phone}</p>
        <p style="color:#888;font-size:12px">Payment is Cash on Delivery — please keep the exact amount ready. Ships in 2–4 business days.</p>
      </div>`;

    await resend.emails.send({
      from: FROM,
      to: order.email,
      subject: `Your Osmium order ${order.orderNumber} is confirmed`,
      html,
    });
  } catch (e) {
    console.error("Customer confirmation email failed:", (e as Error).message);
  }
}
