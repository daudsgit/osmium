import { getContent } from "@/lib/content";
import TilesForm from "./TilesForm";

export const revalidate = 0;

export default async function TilesContent() {
  const c = await getContent();
  return <TilesForm tiles={c.categoryTiles} positions={c.positions} />;
}
