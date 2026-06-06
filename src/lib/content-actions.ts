"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { assertAdmin } from "@/lib/assert-admin";
import { CONTENT_PATH, DEFAULTS, type SiteContent } from "@/lib/content";

export type SaveState = { error?: string; ok?: boolean };

const BUCKET = "product-images";
const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

type Admin = ReturnType<typeof createAdminClient>;

async function readStored(admin: Admin): Promise<Partial<SiteContent>> {
  const { data } = await admin.storage.from(BUCKET).download(CONTENT_PATH);
  if (!data) return {};
  try {
    return JSON.parse(await data.text());
  } catch {
    return {};
  }
}

async function writeStored(admin: Admin, content: Partial<SiteContent>) {
  const blob = new Blob([JSON.stringify(content, null, 2)], {
    type: "application/json",
  });
  const { error } = await admin.storage
    .from(BUCKET)
    .upload(CONTENT_PATH, blob, { upsert: true, contentType: "application/json" });
  if (error) throw new Error(error.message);
}

async function uploadImage(
  admin: Admin,
  file: File | null,
  tag: string
): Promise<string | null> {
  if (!file || file.size === 0) return null;
  if (!ALLOWED_MIME.has(file.type)) {
    throw new Error("Only JPEG, PNG, WebP, or AVIF images are allowed.");
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `site/${tag}-${Date.now()}.${ext}`;
  const { error } = await admin.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw new Error("Upload failed: " + error.message);
  return admin.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/lookbook");
  revalidatePath("/admin/content");
}

async function pick(admin: Admin, fd: FormData, fileField: string, tag: string) {
  const uploaded = await uploadImage(admin, fd.get(fileField) as File, tag);
  return uploaded || (fd.get(`${fileField}_current`) as string) || "";
}

function posOf(fd: FormData, field: string): string {
  return (fd.get(`${field}_pos`) as string) || "center";
}

export async function saveHomepage(
  _prev: SaveState,
  fd: FormData
): Promise<SaveState> {
  try {
    await assertAdmin();
  } catch {
    return { error: "Unauthorized." };
  }

  const admin = createAdminClient();
  try {
    const stored = await readStored(admin);

    const announcements = ((fd.get("announcements") as string) || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const next: Partial<SiteContent> = {
      ...stored,
      announcements,
      campaign: {
        volume: (fd.get("campaign_volume") as string) || "",
        name: (fd.get("campaign_name") as string) || "",
      },
      hero: {
        image: await pick(admin, fd, "hero_image", "hero"),
        script: (fd.get("hero_script") as string) || "",
        headline: (fd.get("hero_headline") as string) || "",
        subtext: (fd.get("hero_subtext") as string) || "",
        cta: (fd.get("hero_cta") as string) || "",
      },
      band: {
        left: await pick(admin, fd, "band_left", "band-left"),
        right: await pick(admin, fd, "band_right", "band-right"),
        script: (fd.get("band_script") as string) || "",
        heading: (fd.get("band_heading") as string) || "",
        cta: (fd.get("band_cta") as string) || "",
      },
      editorial: {
        image: await pick(admin, fd, "editorial_image", "editorial"),
        script: (fd.get("editorial_script") as string) || "",
        heading: (fd.get("editorial_heading") as string) || "",
        body: (fd.get("editorial_body") as string) || "",
        cta: (fd.get("editorial_cta") as string) || "",
      },
      enclave: {
        image: await pick(admin, fd, "enclave_image", "enclave"),
        script: (fd.get("enclave_script") as string) || "",
        body: (fd.get("enclave_body") as string) || "",
        cta: (fd.get("enclave_cta") as string) || "",
      },
      positions: {
        ...stored.positions,
        hero_image: posOf(fd, "hero_image"),
        band_left: posOf(fd, "band_left"),
        band_right: posOf(fd, "band_right"),
        editorial_image: posOf(fd, "editorial_image"),
        enclave_image: posOf(fd, "enclave_image"),
      },
    };

    await writeStored(admin, next);
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidateAll();
  redirect("/admin/content?saved=homepage");
}

export async function saveTiles(
  _prev: SaveState,
  fd: FormData
): Promise<SaveState> {
  try {
    await assertAdmin();
  } catch {
    return { error: "Unauthorized." };
  }

  const admin = createAdminClient();
  try {
    const stored = await readStored(admin);
    const labels = ["Outerwear", "Knitwear", "Shirts", "Pants"];
    const tiles = [];
    const positions = { ...stored.positions };
    for (const label of labels) {
      tiles.push({
        label,
        image: await pick(admin, fd, `tile_${label}`, `tile-${label}`),
      });
      positions[`tile_${label}`] = posOf(fd, `tile_${label}`);
    }
    await writeStored(admin, { ...stored, categoryTiles: tiles, positions });
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidateAll();
  redirect("/admin/content?saved=tiles");
}

export async function saveCollectionBanners(
  _prev: SaveState,
  fd: FormData
): Promise<SaveState> {
  try {
    await assertAdmin();
  } catch {
    return { error: "Unauthorized." };
  }

  const admin = createAdminClient();
  try {
    const stored = await readStored(admin);
    const keys = ["All", "Outerwear", "Knitwear", "Shirts", "Pants"];
    const banners: Record<string, { left: string; right: string }> = {};
    const positions = { ...stored.positions };
    for (const k of keys) {
      banners[k] = {
        left: await pick(admin, fd, `banner_${k}_left`, `colbanner-${k}-l`),
        right: await pick(admin, fd, `banner_${k}_right`, `colbanner-${k}-r`),
      };
      positions[`banner_${k}_left`] = posOf(fd, `banner_${k}_left`);
      positions[`banner_${k}_right`] = posOf(fd, `banner_${k}_right`);
    }
    await writeStored(admin, { ...stored, collectionBanners: banners, positions });
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidateAll();
  redirect("/admin/content?saved=collection");
}

export async function addLookbookImages(
  _prev: SaveState,
  fd: FormData
): Promise<SaveState> {
  try {
    await assertAdmin();
  } catch {
    return { error: "Unauthorized." };
  }

  const admin = createAdminClient();
  try {
    const stored = await readStored(admin);
    const files = fd.getAll("images") as File[];
    const urls: string[] = [];
    for (const f of files) {
      const u = await uploadImage(admin, f, "lookbook");
      if (u) urls.push(u);
    }
    if (urls.length === 0) return { error: "Choose at least one image." };
    const current =
      stored.lookbook && stored.lookbook.length ? stored.lookbook : DEFAULTS.lookbook;
    await writeStored(admin, { ...stored, lookbook: [...current, ...urls] });
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidateAll();
  redirect("/admin/content?saved=lookbook");
}

export async function removeLookbookImage(url: string) {
  await assertAdmin();
  const admin = createAdminClient();
  const stored = await readStored(admin);
  const current = stored.lookbook || [];
  await writeStored(admin, {
    ...stored,
    lookbook: current.filter((u) => u !== url),
  });
  revalidateAll();
}
