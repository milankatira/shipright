import type { Theme } from "@/lib/validation";

interface Palette {
  label: string;
  page: string;
  card: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  onAccent: string;
  dark?: boolean;
}

// Adapted from the daisyUI themes of the same names, with text and accent
// colors adjusted until every pair is readable (see tests/themes.test.ts).
export const palettes: Record<Theme, Palette> = {
  LIGHT: {
    label: "Light",
    page: "#f3f4fb",
    card: "#ffffff",
    border: "#dcdff0",
    text: "#15182d",
    muted: "#555a75",
    accent: "#4f46e5",
    onAccent: "#ffffff",
  },
  DARK: {
    label: "Dark",
    page: "#0e1016",
    card: "#181b24",
    border: "#2d3240",
    text: "#eef0f6",
    muted: "#a4abbd",
    accent: "#8b93ff",
    onAccent: "#0d1020",
    dark: true,
  },
  CUPCAKE: {
    label: "Cupcake",
    page: "#fbf3ee",
    card: "#ffffff",
    border: "#efdcd1",
    text: "#291334",
    muted: "#6b5a72",
    accent: "#0f767c",
    onAccent: "#ffffff",
  },
  VALENTINE: {
    label: "Valentine",
    page: "#fae7f4",
    card: "#fff7fc",
    border: "#efc6de",
    text: "#4a1d2c",
    muted: "#7a475b",
    accent: "#c4365a",
    onAccent: "#ffffff",
  },
  RETRO: {
    label: "Retro",
    page: "#f1e7cf",
    card: "#fffaee",
    border: "#dac9a0",
    text: "#2b2422",
    muted: "#65574a",
    accent: "#b4472a",
    onAccent: "#ffffff",
  },
  NORD: {
    label: "Nord",
    page: "#eceff4",
    card: "#ffffff",
    border: "#d3dae6",
    text: "#2e3440",
    muted: "#525d73",
    accent: "#4a6d99",
    onAccent: "#ffffff",
  },
  CYBERPUNK: {
    label: "Cyberpunk",
    page: "#0c0b18",
    card: "#171529",
    border: "#3a3563",
    text: "#f7f5ff",
    muted: "#b3aed3",
    accent: "#fcee0a",
    onAccent: "#14120a",
    dark: true,
  },
  AQUA: {
    label: "Aqua",
    page: "#06263a",
    card: "#0b344d",
    border: "#1d5573",
    text: "#ecf9ff",
    muted: "#a9cbdc",
    accent: "#2dd4e0",
    onAccent: "#04262b",
    dark: true,
  },
  DRACULA: {
    label: "Dracula",
    page: "#282a36",
    card: "#343746",
    border: "#4d5168",
    text: "#f8f8f2",
    muted: "#c3c7dc",
    accent: "#ff79c6",
    onAccent: "#282a36",
    dark: true,
  },
  SYNTHWAVE: {
    label: "Synthwave",
    page: "#1a103d",
    card: "#261a55",
    border: "#463683",
    text: "#f9f7fd",
    muted: "#bdb1e3",
    accent: "#e779c1",
    onAccent: "#1a103d",
    dark: true,
  },
  FOREST: {
    label: "Forest",
    page: "#111915",
    card: "#19241f",
    border: "#30443a",
    text: "#e6efe9",
    muted: "#a3b7ac",
    accent: "#1eb854",
    onAccent: "#04140a",
    dark: true,
  },
  COFFEE: {
    label: "Coffee",
    page: "#20161f",
    card: "#2c1f2a",
    border: "#4d3948",
    text: "#f0dfc4",
    muted: "#c6ad8e",
    accent: "#db924b",
    onAccent: "#20161f",
    dark: true,
  },
};

export const themes = Object.keys(palettes) as Theme[];

const channels = (hex: string) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

/** Blends `amount` (0 to 1) of one color into another. */
export function mix(color: string, into: string, amount: number): string {
  const from = channels(color);
  return `#${channels(into)
    .map((value, i) => Math.round(value + (from[i] - value) * amount))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")}`;
}

/** Converts a hex color to the "h s% l%" form the shadcn variables use. */
function toHsl(hex: string): string {
  const [r, g, b] = channels(hex).map((value) => value / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 2;
  const saturation = delta && delta / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;
  if (delta) {
    if (max === r) hue = ((g - b) / delta + 6) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
  }
  const percent = (value: number) => `${(value * 100).toFixed(1)}%`;
  return `${(hue * 60).toFixed(1)} ${percent(saturation)} ${percent(lightness)}`;
}

/** The subtle fill behind tabs and hovered buttons. */
export const subtleFill = ({ text, page }: Palette) => mix(text, page, 0.07);

function toStyle(palette: Palette): React.CSSProperties {
  const { page, card, border, text, muted, accent, onAccent, dark } = palette;
  const colors = {
    background: page,
    foreground: text,
    card,
    "card-foreground": text,
    primary: accent,
    "primary-foreground": onAccent,
    secondary: subtleFill(palette),
    "secondary-foreground": text,
    muted: subtleFill(palette),
    "muted-foreground": muted,
    accent: subtleFill(palette),
    "accent-foreground": text,
    destructive: dark ? "#ffb4b4" : "#a61b1b",
    border,
    input: mix(text, border, 0.2),
    ring: accent,
  };
  const variables = Object.fromEntries(
    Object.entries(colors).map(([name, hex]) => [`--${name}`, toHsl(hex)]),
  );
  return { ...variables, colorScheme: dark ? "dark" : "light" };
}

/** Put on a wrapper: every shadcn component inside takes the theme's colors. */
export const themeStyles = Object.fromEntries(
  themes.map((theme) => [theme, toStyle(palettes[theme])]),
) as Record<Theme, React.CSSProperties>;
