import { expect, test } from "vitest";
import { decodeSlug, slugify } from "@/lib/slug";

test.each([
  ["My Next App", "my-next-app"],
  ["  a/b?c#d  ", "a-b-c-d"],
  ["../../admin", "admin"],
  ["मेरा ऐप", "मेरा-ऐप"],
  ["🦄✨", "board"],
])("slugify(%j) is %j", (name, slug) => {
  expect(slugify(name)).toBe(slug);
});

test("decodeSlug round-trips and rejects malformed input", () => {
  expect(decodeSlug(encodeURIComponent("मेरा-ऐप"))).toBe("मेरा-ऐप");
  expect(decodeSlug("%E0%A4%A")).toBeNull();
});
