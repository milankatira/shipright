"use client";

import { useState } from "react";
import { domMax, LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";
import { FeatureCard } from "@/components/feature-card";
import { ThemePicker } from "@/components/theme-picker";
import { Card } from "@/components/ui/card";
import { themeStyles } from "@/lib/board-themes";
import type { VotableFeature } from "@/lib/queries";
import { cn } from "@/lib/utils";
import type { Theme } from "@/lib/validation";

// The first two are tied, so a single vote visibly changes the order.
const sampleFeatures: VotableFeature[] = [
  {
    id: "calendar",
    title: "Calendar sync",
    description: "See due dates next to my meetings.",
    voteCount: 24,
    tag: "WORK_IN_PROGRESS",
    hasVoted: false,
  },
  {
    id: "dark-mode",
    title: "Dark mode",
    description: "My eyes hurt at night. Please add this.",
    voteCount: 24,
    tag: "NEW",
    hasVoted: false,
  },
  {
    id: "export",
    title: "Export to CSV",
    description: "I need this for my monthly report.",
    voteCount: 17,
    tag: "SHIPPED",
    hasVoted: false,
  },
];

/** A working sample board: votes re-rank it and the themes are the real ones. */
export function DemoBoard() {
  const [theme, setTheme] = useState<Theme>("LIGHT");
  const [features, setFeatures] = useState(sampleFeatures);
  const styles = themeStyles[theme];

  const toggleVote = (id: string) => {
    setFeatures((prev) =>
      prev
        .map((feature) =>
          feature.id === id
            ? {
                ...feature,
                hasVoted: !feature.hasVoted,
                voteCount: feature.voteCount + (feature.hasVoted ? -1 : 1),
              }
            : feature,
        )
        .sort((a, b) => b.voteCount - a.voteCount),
    );
  };

  return (
    <div>
      <Card
        className={cn(
          "border p-4 shadow-xl shadow-primary/10 transition-colors duration-300 sm:p-6",
          styles.page,
          styles.text,
        )}
      >
        <h3 className="text-lg font-bold tracking-tight">Acme Planner</h3>
        <p className={cn("text-sm", styles.muted)}>
          Vote for what we should build next.
        </p>
        <LazyMotion features={domMax} strict>
          <MotionConfig reducedMotion="user">
            <ul className="mt-5 space-y-3">
              {features.map((feature) => (
                <m.li
                  key={feature.id}
                  layout="position"
                  transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                >
                  <FeatureCard
                    feature={feature}
                    styles={styles}
                    onVote={() => toggleVote(feature.id)}
                  />
                </m.li>
              ))}
            </ul>
          </MotionConfig>
        </LazyMotion>
      </Card>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Try it: vote, or switch the theme.
        </p>
        <ThemePicker value={theme} onChange={setTheme} compact />
      </div>
    </div>
  );
}
