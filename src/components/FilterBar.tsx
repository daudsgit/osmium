import Link from "next/link";

const sizes = ["XS", "S", "M", "L", "XL"];

export default function FilterBar({
  count,
  gender,
}: {
  count: number;
  gender?: "Men" | "Women";
}) {
  return (
    <div className="flex flex-col gap-4 border-y border-line py-4 text-[12px] uppercase tracking-[0.12em] text-white/70 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-5">
        <span>{count} Items</span>
        <button className="flex items-center gap-2 transition-colors hover:text-white">
          <span className="text-base leading-none">⇅</span> Filter &amp; Sort
        </button>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/shop?gender=Men"
          className={gender === "Men" ? "text-white" : "text-white/40 hover:text-white"}
        >
          Men
        </Link>
        <Link
          href="/shop?gender=Women"
          className={gender === "Women" ? "text-white" : "text-white/40 hover:text-white"}
        >
          Women
        </Link>
      </div>

      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
        {sizes.map((s) => (
          <span
            key={s}
            className="flex h-9 min-w-9 items-center justify-center border border-line px-2 text-white/70 transition-colors hover:border-white hover:text-white"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
