import { getContent } from "@/lib/content";
import HomepageForm from "./HomepageForm";

export const revalidate = 0;

export default async function HomepageContent() {
  const c = await getContent();
  return <HomepageForm c={c} />;
}
