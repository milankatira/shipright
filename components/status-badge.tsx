import { Badge } from "@/components/ui/badge";
import { featureStatuses } from "@/lib/feature-status";
import { cn } from "@/lib/utils";
import type { FeatureTag } from "@/lib/validation";

export function StatusBadge({
  tag,
  className,
}: {
  tag: FeatureTag;
  className?: string;
}) {
  const { label, dot } = featureStatuses[tag];
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 whitespace-nowrap rounded-full border-[color-mix(in_srgb,currentColor_25%,transparent)] font-medium text-inherit",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </Badge>
  );
}
