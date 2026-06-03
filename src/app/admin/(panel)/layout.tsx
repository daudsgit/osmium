import Link from "next/link";
import { signOut } from "@/lib/admin-actions";

export const metadata = { title: "Admin — Osmium" };

export default function PanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/admin" className="font-display text-lg tracking-[0.15em] text-white">
            OSMIUM
          </Link>
          <nav className="flex items-center gap-6 text-[12px] uppercase tracking-[0.12em] text-white/60">
            <Link href="/admin/products" className="hover:text-white">Products</Link>
            <Link href="/admin/orders" className="hover:text-white">Orders</Link>
            <Link href="/admin/content" className="hover:text-white">Content</Link>
            <Link href="/" className="hover:text-white" target="_blank">View Store ↗</Link>
          </nav>
        </div>
        <form action={signOut}>
          <button className="text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-white">
            Sign Out
          </button>
        </form>
      </header>
      <main className="flex-1 px-5 py-8 sm:px-8">{children}</main>
    </div>
  );
}
