import Link from "next/link";

export const revalidate = 0;

const sections = [
  { href: "/admin/content/homepage", title: "Homepage", desc: "Hero, campaign band, story, enclave, announcements & campaign name." },
  { href: "/admin/content/tiles", title: "Category Tiles", desc: "The four images on the homepage category row." },
  { href: "/admin/content/collection", title: "Collection Banners", desc: "Top banner image per category (All / Outerwear / Knitwear / Shirts / Pants)." },
  { href: "/admin/content/lookbook", title: "Lookbook", desc: "Add or remove the lookbook gallery images." },
];

export default async function ContentHome({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display mb-2 text-4xl uppercase text-white">Content</h1>
      <p className="mb-8 text-sm text-muted-fg">
        Update the images and words on your site. The layout and styling stay fixed,
        so nothing here can break the design.
      </p>

      {saved && (
        <p className="mb-6 border border-white/30 bg-white/5 px-4 py-3 text-sm text-white">
          Saved. Your changes are live.
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="border border-line p-5 transition-colors hover:border-white/40"
          >
            <p className="text-white">{s.title}</p>
            <p className="mt-1 text-[13px] text-muted-fg">{s.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
