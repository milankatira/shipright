"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { featureStatuses, featureTags } from "@/lib/feature-status";
import type { FeatureTag } from "@/lib/validation";

export type FeatureFilter = FeatureTag | "ALL";

export function filterFeatures<T extends { tag: FeatureTag }>(
  features: T[],
  filter: FeatureFilter,
): T[] {
  return filter === "ALL"
    ? features
    : features.filter(({ tag }) => tag === filter);
}

interface FeatureTabsProps {
  features: { tag: FeatureTag }[];
  value: FeatureFilter;
  onChange: (value: FeatureFilter) => void;
}

/** Filters requests by status. Statuses without requests are left out. */
export function FeatureTabs({
  features,
  value,
  onChange,
}: FeatureTabsProps) {
  const used = featureTags.filter(
    (tag) => tag === value || features.some((feature) => feature.tag === tag),
  );
  const options: FeatureFilter[] = ["ALL", ...used];

  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as FeatureFilter)}>
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <TabsList aria-label="Filter by status" className="h-10">
          {options.map((option) => (
            <TabsTrigger
              key={option}
              value={option}
              className="h-8 gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {option === "ALL" ? "All" : featureStatuses[option].label}
              <span className="tabular-nums">
                {filterFeatures(features, option).length}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  );
}
