"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    const supabase = createClient();

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
      // If email confirmation is on, there is no session yet.
      if (!data.session) {
        setInfo("Account created. Check your email to confirm, then sign in.");
        setMode("login");
        setLoading(false);
        return;
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
    }
    router.push("/account");
    router.refresh();
  }

  const input =
    "w-full border border-line bg-transparent px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/60";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-5 py-20">
      <h1 className="font-display text-center text-4xl uppercase text-white">
        {mode === "login" ? "Sign In" : "Create Account"}
      </h1>
      <p className="mt-2 text-center text-[12px] uppercase tracking-[0.18em] text-muted-fg">
        {mode === "login" ? "Welcome back to Osmium" : "Join the Osmium enclave"}
      </p>

      <form onSubmit={submit} className="mt-8 space-y-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
          minLength={6}
          required
        />

        {error && <p className="text-sm text-sale">{error}</p>}
        {info && <p className="text-sm text-white/70">{info}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>

      <button
        onClick={() => {
          setMode(mode === "login" ? "signup" : "login");
          setError(null);
          setInfo(null);
        }}
        className="mt-6 text-center text-[12px] uppercase tracking-[0.12em] text-white/50 hover:text-white"
      >
        {mode === "login"
          ? "New here? Create an account"
          : "Already have an account? Sign in"}
      </button>
    </div>
  );
}
