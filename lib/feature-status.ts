import type { FeatureTag } from "@/lib/validation";

export const featureStatuses: Record<FeatureTag, { label: string; dot: string }> =
  {
    NEW: { label: "New", dot: "bg-sky-500" },
    WORK_IN_PROGRESS: { label: "In progress", dot: "bg-amber-500" },
    SHIPPED: { label: "Shipped", dot: "bg-emerald-500" },
    CANCELLED: { label: "Cancelled", dot: "bg-rose-500" },
  };

export const featureTags = Object.keys(featureStatuses) as FeatureTag[];
