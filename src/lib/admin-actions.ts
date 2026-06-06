"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { assertAdmin } from "@/lib/assert-admin";

const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const VALID_STATUSES = new Set([
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
]);

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function uploadImage(
  admin: ReturnType<typeof createAdminClient>,
  file: File | null,
  slug: string,
  tag: string
): Promise<string | null> {
  if (!file || file.size === 0) return null;
  if (!ALLOWED_MIME.has(file.type)) {
    throw new Error("Only JPEG, PNG, WebP, or AVIF images are allowed.");
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${slug}-${tag}-${Date.now()}.${ext}`;
  const { error } = await admin.storage
    .from("product-images")
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw new Error("Image upload failed: " + error.message);
  return admin.storage.from("product-images").getPublicUrl(path).data.publicUrl;
}

export type SaveState = { error?: string };

export async function saveProduct(
  _prev: SaveState,
  formData: FormData
): Promise<SaveState> {
  try {
    await assertAdmin();
  } catch {
    return { error: "Unauthorized." };
  }

  const admin = createAdminClient();

  const id = (formData.get("id") as string) || "";
  const name = ((formData.get("name") as string) || "").trim();
  const slug = ((formData.get("slug") as string) || "").trim() || slugify(name);

  if (!name) return { error: "Name is required." };

  const sizes = ((formData.get("sizes") as string) || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const priceNum = parseInt((formData.get("price") as string) || "0", 10);
  if (!priceNum || priceNum < 1) return { error: "Enter a valid price." };
  const compareRaw = (formData.get("compare_at") as string) || "";
  const compare_at = compareRaw ? parseInt(compareRaw, 10) : null;

  let image: string;
  let hover_image: string | null;
  try {
    const newImage = await uploadImage(admin, formData.get("imageFile") as File, slug, "main");
    const newHover = await uploadImage(admin, formData.get("hoverFile") as File, slug, "hover");
    image = newImage || ((formData.get("image") as string) || "");
    hover_image = newHover || ((formData.get("hover_image") as string) || "") || null;
  } catch (e) {
    return { error: (e as Error).message };
  }

  if (!image) return { error: "A main image is required." };

  const row = {
    slug,
    name,
    price: priceNum,
    compare_at,
    gender: (formData.get("gender") as string) || "Men",
    category: (formData.get("category") as string) || "Outerwear",
    colorway: (formData.get("colorway") as string) || "",
    description: (formData.get("description") as string) || "",
    sizes,
    image,
    hover_image,
    drop: (formData.get("drop") as string) || "VOL. 04",
    sold_out: formData.get("sold_out") === "on",
    featured: formData.get("featured") === "on",
    active: formData.get("active") === "on",
    sort: parseInt((formData.get("sort") as string) || "0", 10),
  };

  const { error } = id
    ? await admin.from("products").update(row).eq("id", id)
    : await admin.from("products").insert(row);
  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  await assertAdmin();
  const admin = createAdminClient();
  await admin.from("products").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
}

export async function updateOrderStatus(id: string, status: string) {
  await assertAdmin();
  if (!VALID_STATUSES.has(status)) throw new Error("Invalid status value.");
  const admin = createAdminClient();
  await admin.from("orders").update({ status }).eq("id", id);
  revalidatePath("/admin/orders");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
