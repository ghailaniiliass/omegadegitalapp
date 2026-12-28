import { MENU_BUCKET, supabase } from "./supabase";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Returns an error message key (admin dict) or null when the file is acceptable. */
export function validateImageFile(file: File): "image.invalidType" | "image.tooLarge" | null {
  if (!ALLOWED_TYPES.includes(file.type)) return "image.invalidType";
  if (file.size > MAX_IMAGE_BYTES) return "image.tooLarge";
  return null;
}

function extensionFor(file: File): string {
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  return "jpg";
}

/** Uploads an image to Supabase Storage and returns its bucket path. */
export async function uploadMenuImage(file: File, folder: string): Promise<string> {
  const ext = extensionFor(file);
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(MENU_BUCKET).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw error;
  return path;
}

/** Overwrites a known path (used for the restaurant logo). */
export async function uploadMenuImageAtPath(file: File, path: string): Promise<string> {
  const { error } = await supabase.storage.from(MENU_BUCKET).upload(path, file, {
    contentType: file.type,
    upsert: true,
  });
  if (error) throw error;
  return path;
}

/** Slugify a display name into a URL-safe identifier. */
export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
