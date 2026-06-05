import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  // Only the gated areas need session refresh + auth checks. Keeping this off
  // the storefront avoids a Supabase auth round-trip on every page load.
  matcher: ["/admin/:path*", "/account/:path*"],
};
