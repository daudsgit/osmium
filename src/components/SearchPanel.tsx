"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { formatPKR } from "@/lib/products";

type Result = {
  slug: string;
  name: string;
  price: number;
  image: string;
  gender: string;
  category: string;
};

export default function SearchPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQ("");
      setResults([]);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (q.trim().length < 1) {
      setResults([]);
      return;
    }
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative mx-auto mt-24 w-full max-w-2xl px-5">
        <div className="border border-line bg-surface">
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-white/50">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products…"
              className="w-full bg-transparent text-sm text-white placeholder-white/35 outline-none"
            />
            <button onClick={onClose} className="text-[12px] uppercase tracking-widest text-white/50 hover:text-white">
              Esc
            </button>
          </div>

          {q.trim().length > 0 && (
            <div className="max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <p className="px-5 py-6 text-sm text-muted-fg">
                  {loading ? "Searching…" : "No matches."}
                </p>
              ) : (
                <ul>
                  {results.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/product/${r.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-white/5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={r.image} alt="" className="h-14 w-12 flex-shrink-0 object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm text-white">{r.name}</p>
                          <p className="text-[12px] text-muted-fg">{r.gender} · {r.category}</p>
                        </div>
                        <span className="text-[13px] text-white/80">{formatPKR(r.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
