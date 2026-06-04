"use client";

// Resize/compress an image in the browser before upload. Keeps photos sharp
// for web (max 2400px, high JPEG quality) while bringing multi-MB originals
// well under the upload size limit. Returns the original if it's already small
// or not an image.
export async function compressImageFile(
  file: File,
  maxDim = 2400,
  quality = 0.82
): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;

  try {
    const bitmap = await createImageBitmap(file);
    let { width, height } = bitmap;
    const longest = Math.max(width, height);
    if (longest > maxDim) {
      const scale = maxDim / longest;
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality)
    );
    if (!blob || blob.size >= file.size) return file; // never make it bigger

    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", {
      type: "image/jpeg",
      lastModified: Date.now(),
    });
  } catch {
    return file; // fall back to original on any failure
  }
}

// Compress the selected file and replace it on the <input> so the form submits
// the smaller version. Returns an object URL for previewing.
export async function compressInputFile(
  input: HTMLInputElement,
  file: File
): Promise<string> {
  const compressed = await compressImageFile(file);
  const dt = new DataTransfer();
  dt.items.add(compressed);
  input.files = dt.files; // setting .files programmatically does not refire change
  return URL.createObjectURL(compressed);
}

// Compress every selected file on a multi-file <input> in place.
export async function compressInputFiles(input: HTMLInputElement): Promise<void> {
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const dt = new DataTransfer();
  for (const f of files) dt.items.add(await compressImageFile(f));
  input.files = dt.files;
}
