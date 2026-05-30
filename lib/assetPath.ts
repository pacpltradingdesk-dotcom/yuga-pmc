const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public-folder asset with the deploy basePath. */
export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${clean}`;
}
