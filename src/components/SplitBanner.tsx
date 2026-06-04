import Link from "next/link";

// Zara-style: two portraits combined into one full-bleed landscape band.
export default function SplitBanner({
  left,
  right,
  posLeft = "center",
  posRight = "center",
  script,
  heading,
  cta,
  href = "/shop",
}: {
  left: string;
  right: string;
  posLeft?: string;
  posRight?: string;
  script?: string;
  heading?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="relative grid grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={left} alt="" style={{ objectPosition: posLeft }} className="aspect-[3/4] h-full w-full object-cover md:aspect-[4/5]" loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={right} alt="" style={{ objectPosition: posRight }} className="aspect-[3/4] h-full w-full object-cover md:aspect-[4/5]" loading="lazy" />

      {(script || heading || cta) && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {script && (
            <p className="font-script text-3xl text-white drop-shadow sm:text-5xl">{script}</p>
          )}
          {heading && (
            <h2 className="font-display mt-2 text-3xl text-white drop-shadow sm:text-5xl">
              {heading}
            </h2>
          )}
          {cta && (
            <Link
              href={href}
              className="pointer-events-auto mt-5 border-b border-white pb-1 text-[12px] uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-70"
            >
              {cta}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
