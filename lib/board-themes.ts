import type { Theme } from "@/lib/validation";

export interface ThemeStyle {
  label: string;
  /** Colors for the small preview in the theme picker. */
  preview: { page: string; accent: string };
  page: string;
  card: string;
  text: string;
  muted: string;
  input: string;
  error: string;
  button: string;
  vote: string;
  voted: string;
  tabs: string;
  tab: string;
}

export const themeStyles: Record<Theme, ThemeStyle> = {
  LIGHT: {
    label: "Light",
    preview: { page: "#f9fafb", accent: "#4f46e5" },
    page: "bg-gray-50",
    card: "bg-white border-gray-200",
    text: "text-gray-900",
    muted: "text-gray-600",
    input: "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500",
    error: "text-red-700",
    button: "bg-indigo-600 hover:bg-indigo-700 text-white",
    vote: "bg-white border-gray-300 text-gray-800 hover:bg-gray-100",
    voted: "bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700",
    tabs: "bg-gray-200/70 text-gray-600",
    tab: "data-[state=active]:bg-white data-[state=active]:text-gray-900",
  },
  DARK: {
    label: "Dark",
    preview: { page: "#191e24", accent: "#7480ff" },
    page: "bg-[#191e24]",
    card: "bg-[#1f262e] border-white/10",
    text: "text-gray-100",
    muted: "text-gray-400",
    input: "bg-[#191e24] border-white/20 text-gray-100 placeholder:text-gray-400",
    error: "text-red-300",
    button: "bg-[#7480ff] hover:bg-[#8b95ff] text-black",
    vote: "bg-[#262d36] border-white/10 text-gray-200 hover:bg-[#2f3741]",
    voted: "bg-[#7480ff] border-[#7480ff] text-black hover:bg-[#8b95ff]",
    tabs: "bg-white/5 text-gray-400",
    tab: "data-[state=active]:bg-white/10 data-[state=active]:text-gray-100",
  },
  CUPCAKE: {
    label: "Cupcake",
    preview: { page: "#faf7f7", accent: "#75cdcd" },
    page: "bg-[#faf7f7]",
    card: "bg-white border-[#ece3e3]",
    text: "text-gray-800",
    muted: "text-gray-600",
    input: "bg-white border-[#dccfcf] text-gray-800 placeholder:text-gray-500",
    error: "text-red-700",
    button: "bg-[#75cdcd] hover:bg-[#65bdbd] text-gray-900",
    vote: "bg-white border-[#dccfcf] text-gray-800 hover:bg-[#f6f0f0]",
    voted: "bg-[#75cdcd] border-[#75cdcd] text-gray-900 hover:bg-[#65bdbd]",
    tabs: "bg-[#efe7e7] text-gray-600",
    tab: "data-[state=active]:bg-white data-[state=active]:text-gray-900",
  },
  RETRO: {
    label: "Retro",
    preview: { page: "#fef3c7", accent: "#b45309" },
    page: "bg-amber-50",
    card: "bg-white border-amber-200",
    text: "text-gray-800",
    muted: "text-amber-900",
    input: "bg-white border-amber-300 text-gray-900 placeholder:text-gray-500",
    error: "text-red-700",
    button: "bg-amber-700 hover:bg-amber-800 text-white",
    vote: "bg-amber-100 border-amber-200 text-amber-900 hover:bg-amber-200",
    voted: "bg-amber-700 border-amber-700 text-white hover:bg-amber-800",
    tabs: "bg-amber-100 text-amber-900",
    tab: "data-[state=active]:bg-white data-[state=active]:text-amber-950",
  },
  AQUA: {
    label: "Aqua",
    preview: { page: "#cffafe", accent: "#0e7490" },
    page: "bg-cyan-50",
    card: "bg-white border-cyan-200",
    text: "text-gray-800",
    muted: "text-cyan-900",
    input: "bg-white border-cyan-300 text-gray-900 placeholder:text-gray-500",
    error: "text-red-700",
    button: "bg-cyan-700 hover:bg-cyan-800 text-white",
    vote: "bg-cyan-100 border-cyan-200 text-cyan-900 hover:bg-cyan-200",
    voted: "bg-cyan-700 border-cyan-700 text-white hover:bg-cyan-800",
    tabs: "bg-cyan-100 text-cyan-900",
    tab: "data-[state=active]:bg-white data-[state=active]:text-cyan-950",
  },
  CYBERPUNK: {
    label: "Cyberpunk",
    preview: { page: "#4c1d95", accent: "#d8b4fe" },
    page: "bg-violet-950",
    card: "bg-violet-900 border-violet-700",
    text: "text-violet-50",
    muted: "text-violet-200",
    input:
      "bg-violet-950 border-violet-600 text-violet-50 placeholder:text-violet-300",
    error: "text-red-300",
    button: "bg-purple-300 hover:bg-purple-200 text-violet-950",
    vote: "bg-violet-800 border-violet-600 text-violet-100 hover:bg-violet-700",
    voted: "bg-purple-300 border-purple-300 text-violet-950 hover:bg-purple-200",
    tabs: "bg-violet-900 text-violet-200",
    tab: "data-[state=active]:bg-violet-700 data-[state=active]:text-white",
  },
};

export const themes = Object.keys(themeStyles) as Theme[];
