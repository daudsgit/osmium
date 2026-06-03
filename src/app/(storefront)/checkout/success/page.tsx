import Link from "next/link";

export const metadata = { title: "Order Confirmed — Osmium" };

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-script text-4xl text-white">Thank you</p>
      <h1 className="font-display mt-3 text-3xl uppercase text-white sm:text-4xl">
        Order Confirmed
      </h1>

      {order && (
        <p className="mt-6 border border-line px-6 py-3 text-sm tracking-[0.15em] text-white">
          Order No. <span className="text-white">{order}</span>
        </p>
      )}

      <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-fg">
        We&apos;ve received your order and will confirm it by phone shortly.
        Payment is <span className="text-white">Cash on Delivery</span> — please
        keep the exact amount ready when it arrives.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/shop"
          className="border border-white px-10 py-4 text-[12px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="text-[12px] uppercase tracking-[0.2em] text-white/60 hover:text-white"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
