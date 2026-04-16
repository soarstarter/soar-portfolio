export function isPexelsImage(src?: string | null) {
  if (!src) return false;

  try {
    const url = new URL(src);
    return url.hostname === "images.pexels.com";
  } catch {
    return false;
  }
}

export function isRemoteImage(src?: string | null) {
  if (!src) return false;

  try {
    const url = new URL(src);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
