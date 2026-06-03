import Link from "next/link";
import { categoryTiles, media } from "@/lib/products";
import { getProducts } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
import Countdown from "@/components/Countdown";
import FilterBar from "@/components/FilterBar";
import SplitBanner from "@/components/SplitBanner";

export const revalidate = 0; // always read fresh from the database

export default async function Home() {
  const newArrivals = await getProducts({ limit: 8 });

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[92vh] min-h-[600px] items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.hero}
          alt="Osmium Volume 04"
          className="absolute inset-0 h-full w-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
        <div className="relative flex flex-col items-center px-5 text-center">
          <p className="font-script text-3xl text-white drop-shadow sm:text-4xl">
            Discover the Collection
          </p>
          <h1 className="font-display mt-2 text-5xl leading-[0.9] text-white drop-shadow sm:text-7xl lg:text-8xl">
            THREADS OF
            <br />
            HERITAGE
          </h1>
          <div className="mt-8">
            <Countdown />
          </div>
          <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/70">
            Vol. 04 launches soon · Waitlist access 9PM PKT
          </div>
          <Link
            href="/shop"
            className="mt-8 border-b border-white pb-1 text-[13px] uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-70"
          >
            Join Waitlist
          </Link>
        </div>
      </section>

      {/* NEW ARRIVALS — edge-to-edge catalogue */}
      <section className="w-full px-3 py-20 sm:px-4">
        <h2 className="font-display mb-8 text-center text-5xl text-white sm:text-7xl">
          NEW ARRIVALS
        </h2>
        <FilterBar count={newArrivals.length} />
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link
            href="/shop"
            className="inline-block border border-line px-12 py-4 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
          >
            Shop All
          </Link>
        </div>
      </section>

      {/* LANDSCAPE BANNER — between arrivals & categories */}
      <section className="relative flex h-[78vh] min-h-[460px] items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.bannerCraft}
          alt="Made in Pakistan"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative px-5 text-center">
          <p className="font-script text-3xl text-white drop-shadow sm:text-5xl">
            Made in Pakistan
          </p>
          <h2 className="font-display mt-3 text-3xl text-white drop-shadow sm:text-5xl">
            CRAFT, AT WEIGHT
          </h2>
        </div>
      </section>

      {/* CATEGORY TILES — taller */}
      <section className="grid grid-cols-2 lg:grid-cols-4">
        {categoryTiles.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="group relative aspect-[2/3] overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.label}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />
            <span className="font-display absolute inset-0 flex items-center justify-center text-xl uppercase tracking-[0.15em] text-white drop-shadow sm:text-2xl">
              {c.label}
            </span>
          </Link>
        ))}
      </section>

      {/* TWO-PORTRAIT SPLIT (Zara-style) */}
      <SplitBanner
        left={media.splitLeft}
        right={media.splitRight}
        script="Volume 04"
        heading="THREADS OF HERITAGE"
        cta="Discover the Volume"
        href="/shop"
      />

      {/* EDITORIAL SPLIT */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface md:aspect-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.editorialHeritage}
            alt="The Atelier"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col items-start justify-center gap-6 bg-surface px-8 py-20 sm:px-16 lg:px-24">
          <p className="font-script text-3xl text-white">The Atelier</p>
          <h2 className="font-display text-3xl leading-tight text-white sm:text-5xl">
            REINTERPRETING
            <br />
            HERITAGE
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-fg">
            Osmium reworks South Asian craft — block prints, hand-finishing,
            heavyweight cloth — through a contemporary, drop-based lens. Made in
            small volumes in Pakistan. No restocks.
          </p>
          <Link
            href="/about"
            className="border-b border-white/40 pb-1 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
          >
            Our Story
          </Link>
        </div>
      </section>

      {/* ENCLAVE — B&W band near footer */}
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.bwHorse}
          alt="Join Osmium"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative flex flex-col items-center px-5 text-center">
          <p className="font-script text-4xl text-white drop-shadow">
            Join the Enclave
          </p>
          <p className="mt-4 max-w-md text-[12px] uppercase tracking-[0.18em] text-white/80">
            10% off your first order · Early access to every drop · Points on
            all spend
          </p>
          <Link
            href="/about"
            className="mt-7 border border-white px-12 py-4 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
          >
            Sign Up
          </Link>
        </div>
      </section>
    </>
  );
}
