/**
 * Prefix public asset paths with Next.js basePath (needed for GitHub Pages).
 * next/image and next/link handle this automatically; raw <img>/<video>/<a> do not.
 */
export function assetPath(path: string): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!base) return normalized;
  return `${base}${normalized}`;
}
