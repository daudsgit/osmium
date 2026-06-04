import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { Address } from "@/lib/profile";
import AccountClient from "./AccountClient";

export const metadata = { title: "Account — Osmium" };
export const revalidate = 0;

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Order history: server-side, filtered to the signed-in user's own email.
  const admin = createAdminClient();
  const { data: orders } = await admin
    .from("orders")
    .select("order_number,created_at,items,total,status")
    .eq("email", user.email)
    .order("created_at", { ascending: false });

  return (
    <AccountClient
      email={user.email || ""}
      name={(user.user_metadata?.name as string) || ""}
      addresses={(user.user_metadata?.addresses as Address[]) || []}
      orders={orders || []}
    />
  );
}
