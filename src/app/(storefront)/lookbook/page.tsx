import { getContent } from "@/lib/content";

export const metadata = { title: "Lookbook — Osmium" };
export const revalidate = 0;

export default async function LookbookPage() {
  const c = await getContent();
  return (
    <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8">
      <header className="mb-14 text-center">
        <p className="font-script text-3xl text-white sm:text-4xl">
          {c.campaign.volume}
        </p>
        <h1 className="font-display mt-2 text-5xl uppercase text-white sm:text-7xl">
          {c.campaign.name}
        </h1>
        <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-muted-fg">
          Shot on location · Lahore
        </p>
      </header>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {c.lookbook.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${src}-${i}`}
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
