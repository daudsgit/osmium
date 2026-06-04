import { getContent } from "@/lib/content";
import CollectionForm from "./CollectionForm";

export const revalidate = 0;

export default async function CollectionContent() {
  const c = await getContent();
  return <CollectionForm banners={c.collectionBanners} positions={c.positions} />;
}
