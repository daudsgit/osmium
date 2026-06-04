"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "signup" | "otp";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();
  const input =
    "w-full border border-line bg-transparent px-4 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-white/60";

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return setError(error.message);
    router.push("/account");
    router.refresh();
  }

  async function handleSignup() {
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    if (!name.trim()) return setError("Please enter your name.");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name: name.trim() } },
    });
    if (error) return setError(error.message);
    if (data.session) {
      router.push("/account");
      router.refresh();
      return;
    }
    // Email confirmation required → move to OTP step.
    setInfo("We sent a 6-digit code to your email. Enter it below to verify.");
    setMode("otp");
  }

  async function handleVerify() {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code.trim(),
      type: "signup",
    });
    if (error) return setError(error.message);
    router.push("/account");
    router.refresh();
  }

  async function resendCode() {
    setError(null);
    const { error } = await supabase.auth.resend({ type: "signup", email });
    setInfo(error ? null : "A new code is on the way.");
    if (error) setError(error.message);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") await handleLogin();
      else if (mode === "signup") await handleSignup();
      else await handleVerify();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-5 py-20">
      <h1 className="font-display text-center text-4xl uppercase text-white">
        {mode === "login" ? "Sign In" : mode === "signup" ? "Create Account" : "Verify Email"}
      </h1>
      <p className="mt-2 text-center text-[12px] uppercase tracking-[0.18em] text-muted-fg">
        {mode === "otp" ? email : mode === "login" ? "Welcome back to Osmium" : "Join the Osmium enclave"}
      </p>

      <form onSubmit={submit} className="mt-8 space-y-3">
        {mode === "signup" && (
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={input}
            required
          />
        )}

        {mode !== "otp" && (
          <>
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
          </>
        )}

        {mode === "signup" && (
          <input
            type="password"
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={input}
            minLength={6}
            required
          />
        )}

        {mode === "otp" && (
          <input
            type="text"
            inputMode="numeric"
            placeholder="6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className={`${input} text-center text-lg tracking-[0.4em]`}
            required
          />
        )}

        {error && <p className="text-sm text-sale">{error}</p>}
        {info && <p className="text-sm text-white/70">{info}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white py-3 text-[12px] uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {loading
            ? "Please wait…"
            : mode === "login"
            ? "Sign In"
            : mode === "signup"
            ? "Create Account"
            : "Verify & Continue"}
        </button>
      </form>

      {mode === "otp" ? (
        <button
          onClick={resendCode}
          className="mt-6 text-center text-[12px] uppercase tracking-[0.12em] text-white/50 hover:text-white"
        >
          Didn&apos;t get it? Resend code
        </button>
      ) : (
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
      )}
    </div>
  );
}
