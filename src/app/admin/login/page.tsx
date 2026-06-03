"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5">
      <form onSubmit={submit} className="w-full max-w-sm">
        <div className="font-display mb-1 text-center text-3xl tracking-[0.15em] text-white">
          OSMIUM
        </div>
        <p className="mb-8 text-center text-[11px] uppercase tracking-[0.2em] text-muted-fg">
          Admin Access
        </p>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/60"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/60"
            required
          />
        </div>

        {error && <p className="mt-4 text-sm text-sale">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-white py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
