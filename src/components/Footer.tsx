import Link from "next/link";

const payments = ["AMEX", "VISA", "MC", "PayPal", "Apple Pay", "GPay"];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-black">
      {/* newsletter band */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-xl px-5 py-16 text-center">
          <p className="font-script text-4xl text-white">Join Osmium</p>
          <p className="mt-3 text-[12px] uppercase tracking-[0.15em] text-muted-fg">
            Early access to drops. Nothing else.
          </p>
          <form className="mx-auto mt-6 flex max-w-sm items-center border-b border-white/30">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-transparent py-3 text-sm text-white placeholder-white/35 outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap py-3 text-[12px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 max-w-sm md:col-span-1">
            <p className="text-sm leading-relaxed text-muted-fg">
              Osmium is a South Asian contemporary label reinterpreting heritage
              and craft through heavyweight, drop-based menswear.
            </p>
            <div className="mt-5 flex gap-4 text-[12px] uppercase tracking-[0.15em] text-white/70">
              <a href="#" className="hover:text-white">
                Instagram
              </a>
              <a href="#" className="hover:text-white">
                TikTok
              </a>
            </div>
          </div>

          <FooterCol
            title="Shop"
            items={[
              ["New In", "/shop"],
              ["Outerwear", "/shop?category=Outerwear"],
              ["Knitwear", "/shop?category=Knitwear"],
              ["Pants", "/shop?category=Pants"],
            ]}
          />
          <FooterCol
            title="About"
            items={[
              ["Our Story", "/about"],
              ["Lookbook", "/lookbook"],
              ["Press", "/about"],
            ]}
          />
          <FooterCol
            title="Get in Touch"
            items={[
              ["Contact", "/about"],
              ["Shipping & Returns", "/about"],
              ["Sizing", "/about"],
            ]}
          />
        </div>

        <div className="mt-16 flex flex-col items-center gap-6">
          <div className="font-display text-3xl tracking-[0.15em] text-white">
            OSMIUM
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {payments.map((p) => (
              <span
                key={p}
                className="rounded border border-line px-2 py-1 text-[10px] uppercase tracking-wider text-white/40"
              >
                {p}
              </span>
            ))}
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-white/35">
            © {new Date().getFullYear()} Osmium · Made in Pakistan · PK / PKR
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div>
      <h4 className="mb-4 text-[11px] uppercase tracking-[0.18em] text-white/40">
        {title}
      </h4>
      <ul className="space-y-3 text-[13px] text-white/70">
        {items.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
