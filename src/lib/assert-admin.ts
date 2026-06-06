import "server-only";
import { createClient } from "@/lib/supabase/server";

export async function assertAdmin(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail || !user || user.email !== adminEmail) {
    throw new Error("Unauthorized");
  }
}
