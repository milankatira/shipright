/** Turns a board name into a URL-safe slug. Keeps non-Latin letters. */
export function slugify(name: string): string {
  return (
    name
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "board"
  );
}

/** Route params arrive percent-encoded; malformed input returns null. */
export function decodeSlug(param: string): string | null {
  try {
    return decodeURIComponent(param);
  } catch {
    return null;
  }
}
