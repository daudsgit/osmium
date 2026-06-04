import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import { getContent, objPos } from "@/lib/content";
import ProductCard from "@/components/ProductCard";
import Countdown from "@/components/Countdown";
import FilterBar from "@/components/FilterBar";
import SplitBanner from "@/components/SplitBanner";

export const revalidate = 0;

export default async function Home() {
  const [newArrivals, c] = await Promise.all([
    getProducts({ limit: 8 }),
    getContent(),
  ]);

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[92vh] min-h-[600px] items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.hero.image}
          alt={c.campaign.name}
          style={{ objectPosition: objPos(c, "hero_image") }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
        <div className="relative flex flex-col items-center px-5 text-center">
          {c.hero.script && (
            <p className="font-script text-3xl text-white drop-shadow sm:text-4xl">
              {c.hero.script}
            </p>
          )}
          <h1 className="font-display mt-2 max-w-4xl text-5xl leading-[0.9] text-white drop-shadow sm:text-7xl lg:text-8xl">
            {c.hero.headline}
          </h1>
          <div className="mt-8">
            <Countdown />
          </div>
          {c.hero.subtext && (
            <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/70">
              {c.hero.subtext}
            </div>
          )}
          {c.hero.cta && (
            <Link
              href="/shop"
              className="mt-8 border-b border-white pb-1 text-[13px] uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-70"
            >
              {c.hero.cta}
            </Link>
          )}
        </div>
      </section>

      {/* NEW ARRIVALS */}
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

      {/* TWO-PORTRAIT BAND (crisp on wide screens) */}
      <SplitBanner
        left={c.band.left}
        right={c.band.right}
        posLeft={objPos(c, "band_left")}
        posRight={objPos(c, "band_right")}
        script={c.band.script}
        heading={c.band.heading}
        cta={c.band.cta}
        href="/shop"
      />

      {/* CATEGORY TILES */}
      <section className="grid grid-cols-2 lg:grid-cols-4">
        {c.categoryTiles.map((t) => (
          <Link
            key={t.label}
            href={`/shop?category=${encodeURIComponent(t.label)}`}
            className="group relative aspect-[2/3] overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={t.image}
              alt={t.label}
              style={{ objectPosition: objPos(c, `tile_${t.label}`) }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />
            <span className="font-display absolute inset-0 flex items-center justify-center text-xl uppercase tracking-[0.15em] text-white drop-shadow sm:text-2xl">
              {t.label}
            </span>
          </Link>
        ))}
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface md:aspect-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.editorial.image}
            alt={c.editorial.heading}
            style={{ objectPosition: objPos(c, "editorial_image") }}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col items-start justify-center gap-6 bg-surface px-8 py-20 sm:px-16 lg:px-24">
          {c.editorial.script && (
            <p className="font-script text-3xl text-white">{c.editorial.script}</p>
          )}
          <h2 className="font-display text-3xl leading-tight text-white sm:text-5xl">
            {c.editorial.heading}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-fg">
            {c.editorial.body}
          </p>
          {c.editorial.cta && (
            <Link
              href="/about"
              className="border-b border-white/40 pb-1 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
            >
              {c.editorial.cta}
            </Link>
          )}
        </div>
      </section>

      {/* ENCLAVE */}
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.enclave.image}
          alt={c.enclave.script}
          style={{ objectPosition: objPos(c, "enclave_image") }}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative flex flex-col items-center px-5 text-center">
          <p className="font-script text-4xl text-white drop-shadow">
            {c.enclave.script}
          </p>
          <p className="mt-4 max-w-md text-[12px] uppercase tracking-[0.18em] text-white/80">
            {c.enclave.body}
          </p>
          {c.enclave.cta && (
            <Link
              href="/about"
              className="mt-7 border border-white px-12 py-4 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
            >
              {c.enclave.cta}
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
