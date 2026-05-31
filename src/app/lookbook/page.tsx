import { media } from "@/lib/products";

export const metadata = { title: "Lookbook — Osmium" };

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8">
      <header className="mb-14 text-center">
        <p className="font-script text-3xl text-white sm:text-4xl">
          Volume 04
        </p>
        <h1 className="font-display mt-2 text-5xl text-white sm:text-7xl">
          THREADS OF HERITAGE
        </h1>
        <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-muted-fg">
          Shot on location · Lahore
        </p>
      </header>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {media.lookbook.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`Lookbook ${i + 1}`}
            className={`w-full bg-surface object-cover ${
              i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/5]"
            }`}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
