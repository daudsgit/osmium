"use client";

import { useTransition } from "react";
import { updateOrderStatus } from "@/lib/admin-actions";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function OrderStatus({ id, status }: { id: string; status: string }) {
  const [pending, start] = useTransition();
  return (
    <select
      defaultValue={status}
      disabled={pending}
      onChange={(e) => start(() => updateOrderStatus(id, e.target.value))}
      className="border border-line bg-black px-3 py-1.5 text-[12px] uppercase tracking-wider text-white outline-none focus:border-white/60 disabled:opacity-50"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
