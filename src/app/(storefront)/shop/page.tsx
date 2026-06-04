import { getProducts } from "@/lib/catalog";
import { getContent } from "@/lib/content";
import CollectionView from "@/components/CollectionView";

export const metadata = { title: "Collection — Osmium" };
export const revalidate = 0;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    sale?: string;
    gender?: string;
    size?: string;
    sort?: string;
  }>;
}) {
  const sp = await searchParams;
  const [allProducts, content] = await Promise.all([getProducts(), getContent()]);

  return (
    <CollectionView
      allProducts={allProducts}
      banners={content.collectionBanners}
      positions={content.positions}
      campaign={content.campaign}
      initial={{
        gender: sp.gender,
        category: sp.category,
        size: sp.size,
        sort: sp.sort,
        sale: sp.sale === "1",
      }}
    />
  );
}
