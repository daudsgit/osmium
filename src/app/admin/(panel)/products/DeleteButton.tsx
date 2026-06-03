"use client";

import { useTransition } from "react";
import { deleteProduct } from "@/lib/admin-actions";

export default function DeleteButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => {
        if (confirm(`Delete "${name}"? This cannot be undone.`)) {
          start(() => deleteProduct(id));
        }
      }}
      className="text-[12px] uppercase tracking-wider text-sale/80 hover:text-sale disabled:opacity-50"
    >
      {pending ? "…" : "Delete"}
    </button>
  );
}
