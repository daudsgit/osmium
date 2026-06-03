import { CartProvider } from "@/lib/cart";
import { getContent } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export const revalidate = 0;

export default async function StorefrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const c = await getContent();
  return (
    <CartProvider>
      <div className="flex min-h-full flex-col">
        <Nav announcements={c.announcements} />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
