const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/vatbrz_web";

export const BASE_PATH =
  rawBasePath === "/" ? "" : rawBasePath.replace(/\/+$/, "");

const rawSiteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://chupasseios.github.io";

export const SITE_ORIGIN = rawSiteOrigin.replace(/\/+$/, "");

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
