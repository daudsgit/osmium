"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Customer sign-out (returns to storefront home).
export async function signOutCustomer() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
