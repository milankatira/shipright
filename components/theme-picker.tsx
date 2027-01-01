"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { palettes, themes } from "@/lib/board-themes";
import { cn } from "@/lib/utils";
import type { Theme } from "@/lib/validation";

interface ThemePickerProps {
  value: Theme;
  onChange: (theme: Theme) => void;
  /** Shows only the color swatches. */
  compact?: boolean;
}

export function ThemePicker({ value, onChange, compact }: ThemePickerProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      // Radix sends "" when the active item is pressed again; keep the theme.
      onValueChange={(next) => next && onChange(next as Theme)}
      aria-label="Board theme"
      className={cn(compact ? "flex-wrap justify-start gap-1" : "grid grid-cols-2 gap-2")}
    >
      {themes.map((theme) => {
        const { label, page, accent } = palettes[theme];
        return (
          <ToggleGroupItem
            key={theme}
            value={theme}
            aria-label={label}
            title={label}
            className={cn(
              "data-[state=on]:bg-accent data-[state=on]:ring-2 data-[state=on]:ring-primary",
              compact
                ? "size-9 min-w-0 rounded-full p-0"
                : "h-11 justify-start gap-2 border px-2.5",
            )}
          >
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full border border-black/15"
              style={{ backgroundColor: page }}
            >
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: accent }}
              />
            </span>
            {!compact && <span className="text-sm">{label}</span>}
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
