import { getContent } from "@/lib/content";
import LookbookManager from "./LookbookManager";

export const revalidate = 0;

export default async function LookbookContent() {
  const c = await getContent();
  return <LookbookManager images={c.lookbook} />;
}
