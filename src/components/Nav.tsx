"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { createClient } from "@/lib/supabase/client";
import SearchPanel from "./SearchPanel";

const leftLinks = [
  { href: "/shop?gender=Men", label: "Men" },
  { href: "/shop?gender=Women", label: "Women" },
  { href: "/shop?sale=1", label: "Sale" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
];

const defaultPromos = [
  "Free shipping on orders over PKR 15,000",
  "Vol. 04 · Threads of Heritage · Out now",
  "Complimentary alterations on all tailoring",
];

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}
function IconUser() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5S20 17 20 21" strokeLinecap="round" />
    </svg>
  );
}
function IconBag() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav({ announcements }: { announcements?: string[] }) {
  const { count, open } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const promos = announcements && announcements.length ? announcements : defaultPromos;

  // Determine login state client-side from the local session (no network call),
  // so storefront pages don't pay a server auth round-trip on every load.
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => setLoggedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setLoggedIn(!!session)
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <>
      {/* announcement marquee */}
      <div className="overflow-hidden border-b border-line bg-black">
        <div className="flex w-max animate-marquee whitespace-nowrap py-2.5">
          {Array.from({ length: 2 }).map((_, b) => (
            <div key={b} className="flex">
              {promos.map((t, i) => (
                <span
                  key={`${b}-${i}`}
                  className="mx-8 flex items-center text-[11px] uppercase tracking-[0.18em] text-white/70"
                >
                  {t}
                  <span className="ml-8 text-white/25">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-black/80 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
          {/* left: nav */}
          <nav className="hidden items-center gap-7 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75 lg:flex">
            {leftLinks.map((l) => (
              <Link key={l.label} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="justify-self-start text-white lg:hidden"
            aria-label="Menu"
          >
            <div className="space-y-[5px]">
              <span className="block h-0.5 w-6 bg-white" />
              <span className="block h-0.5 w-6 bg-white" />
              <span className="block h-0.5 w-4 bg-white" />
            </div>
          </button>

          {/* center: logo */}
          <Link
            href="/"
            className="font-display justify-self-center text-2xl tracking-[0.12em] text-white"
          >
            OSMIUM
          </Link>

          {/* right: utilities + icons */}
          <div className="flex items-center justify-end gap-4 text-white/75 sm:gap-5">
            <span className="hidden text-[12px] uppercase tracking-[0.12em] text-white/45 lg:inline">
              PK / PKR
            </span>
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="transition-colors hover:text-white"
            >
              <IconSearch />
            </button>
            <Link
              href={loggedIn ? "/account" : "/login"}
              aria-label={loggedIn ? "Account" : "Sign in"}
              className="transition-colors hover:text-white"
            >
              <IconUser />
            </Link>
            <button
              onClick={open}
              aria-label="Bag"
              className="relative transition-colors hover:text-white"
            >
              <IconBag />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-black">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        {mobileOpen && (
          <div className="border-t border-line bg-black px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-4 text-sm uppercase tracking-[0.12em] text-white/80">
              {leftLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
