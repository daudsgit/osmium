import { media } from "@/lib/products";

export const metadata = { title: "About — Osmium" };

export default function AboutPage() {
  return (
    <div>
      {/* banner */}
      <section className="relative flex h-[50vh] min-h-[360px] items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.bannerCraft}
          alt="Osmium"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative text-center">
          <p className="font-script text-3xl text-white sm:text-4xl">Element 76</p>
          <h1 className="font-display mt-2 text-5xl text-white sm:text-7xl">
            ABOUT OSMIUM
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
        <div className="space-y-6 text-center text-sm leading-relaxed text-white/70">
          <p>
            Osmium is the densest naturally occurring element. We took that as a
            brief — make considered, heavyweight menswear that reinterprets
            South Asian heritage, and make it in Pakistan.
          </p>
          <p>
            Everything is produced in small volumes. We don&apos;t restock. When
            a volume sells out it moves to the archive and the next begins —
            keeping each release intentional and worth owning.
          </p>
          <p>
            Block prints, hand-finishing, raw selvedge denim, heavyweight knits.
            We lead with craft and cloth, and keep the silhouettes clean. No
            noise.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-3 border-y border-line">
          {[
            ["04", "Volumes"],
            ["100%", "Made in Pakistan"],
            ["0", "Restocks"],
          ].map(([stat, label]) => (
            <div
              key={label}
              className="border-r border-line px-4 py-10 text-center last:border-r-0"
            >
              <div className="font-display text-4xl text-white">{stat}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.15em] text-muted-fg">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="font-script text-3xl text-white">Get in Touch</p>
          <p className="mt-3 text-sm text-muted-fg">
            Wholesale, press, or general queries —{" "}
            <a
              href="mailto:hello@osmium.example"
              className="text-white underline-offset-4 hover:underline"
            >
              hello@osmium.example
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
