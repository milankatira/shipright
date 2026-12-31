import type { Theme } from "@/lib/validation";

interface ThemeStyle {
  background: string;
  container: string;
  input: string;
  button: string;
  text: string;
  secondaryText: string;
  upvoteButton: { default: string; active: string };
}

export const themeStyles: Record<Theme, ThemeStyle> = {
  LIGHT: {
    background: "bg-gray-50",
    container: "bg-white/80 border border-gray-100",
    input: "bg-white ring-gray-300 text-gray-900",
    button: "bg-indigo-500 hover:bg-indigo-600 text-white",
    text: "text-gray-800",
    secondaryText: "text-gray-600",
    upvoteButton: {
      default: "bg-white text-gray-800 border-gray-300 hover:bg-gray-100",
      active: "bg-indigo-500 text-white font-bold"
    }
  },
  DARK: {
    background: "bg-[#191e24]",
    container: "bg-[#1d232a]/80 border-0",
    input: "bg-[#1d232a] text-gray-100 placeholder-gray-500 ring-0",
    button: "bg-[#7480ff] hover:bg-[#5b6af7] text-black",
    text: "text-gray-100",
    secondaryText: "text-gray-400",
    upvoteButton: {
      default: "bg-[#25262b] hover:bg-[#2c2d33] text-gray-400 border-0",
      active: "bg-[#7480ff] text-black border-0 font-bold"
    }
  },
  CUPCAKE: {
    background: "bg-[#faf7f7]",
    container: "bg-white shadow-sm border-0",
    input: "bg-white ring-1 ring-gray-200 text-gray-800 placeholder-gray-400",
    button: "bg-[#75CDCD] hover:bg-[#65bdbd] text-white",
    text: "text-gray-800",
    secondaryText: "text-gray-500",
    upvoteButton: {
      default: "bg-white shadow-sm hover:shadow rounded-xl",
      active: "bg-[#75CDCD] text-white font-bold"
    }
  },
  RETRO: {
    background: "bg-amber-50",
    container: "bg-white/80 border border-amber-100",
    input: "bg-white ring-amber-200 text-gray-900",
    button: "bg-amber-600 hover:bg-amber-700 text-white",
    text: "text-gray-800",
    secondaryText: "text-amber-800",
    upvoteButton: {
      default: "bg-amber-200 hover:bg-amber-300 text-amber-800",
      active: "bg-amber-600 text-white font-bold"
    }
  },
  AQUA: {
    background: "bg-cyan-50",
    container: "bg-white/80 border border-cyan-100",
    input: "bg-white ring-cyan-200 text-gray-900",
    button: "bg-cyan-600 hover:bg-cyan-700 text-white",
    text: "text-gray-800",
    secondaryText: "text-cyan-800",
    upvoteButton: {
      default: "bg-cyan-200 hover:bg-cyan-300 text-cyan-800",
      active: "bg-cyan-600 text-white font-bold"
    }
  },
  CYBERPUNK: {
    background: "bg-violet-900",
    container: "bg-violet-800/80 border border-violet-600",
    input: "bg-violet-900 ring-violet-600 text-violet-50",
    button: "bg-purple-500 hover:bg-purple-600 text-white",
    text: "text-violet-50",
    secondaryText: "text-violet-300",
    upvoteButton: {
      default: "bg-violet-700 hover:bg-violet-800 text-violet-300",
      active: "bg-purple-500 text-white font-bold"
    }
  },
};
