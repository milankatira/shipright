import { describe, expect, test } from "vitest";
import { palettes, subtleFill, themes } from "@/lib/board-themes";
import { themeSchema } from "@/lib/validation";

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

test("every theme that can be saved has a palette", () => {
  expect([...themes].sort()).toEqual([...themeSchema.options].sort());
});

// WCAG AA asks for 4.5:1 on normal text.
describe.each(themes)("%s", (theme) => {
  const palette = palettes[theme];
  const { page, card, text, muted, accent, onAccent, dark } = palette;
  const error = dark ? "#ffb4b4" : "#a61b1b";
  test.each([
    ["text on page", text, page],
    ["text on card", text, card],
    ["muted on page", muted, page],
    ["muted on card", muted, card],
    ["muted on tabs", muted, subtleFill(palette)],
    ["button label", onAccent, accent],
    ["error on card", error, card],
  ])("%s is readable", (_, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });
});
