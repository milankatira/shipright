"use client";

import { useState } from "react";
import { domMax, LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";
import { ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// The first two are tied, so a single vote visibly changes the order.
const samples = [
  { title: "Mobile app", description: "Would love to use this on the go!", votes: 48, voted: false },
  { title: "Dark mode support", description: "My eyes hurt at night! Please add this.", votes: 48, voted: false },
  { title: "Calendar sync", description: "See due dates next to my meetings.", votes: 29, voted: false },
];

/** Sample requests in the hero. Voting re-ranks them, like a real board. */
export function HeroVotes() {
  const [items, setItems] = useState(samples);

  const toggle = (title: string) =>
    setItems((prev) =>
      prev
        .map((item) =>
          item.title === title
            ? { ...item, voted: !item.voted, votes: item.votes + (item.voted ? -1 : 1) }
            : item,
        )
        .sort((a, b) => b.votes - a.votes),
    );

  return (
    <Card className="relative p-5 shadow-2xl sm:p-8">
      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
          <ul className="divide-y">
            {items.map(({ title, description, votes, voted }) => (
              <m.li
                key={title}
                layout="position"
                transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                className="flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"
              >
                <div>
                  <h2 className="text-lg font-semibold">{title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => toggle(title)}
                  aria-pressed={voted}
                  aria-label={`Upvote ${title}, ${votes} votes`}
                  className={cn(
                    "h-14 w-12 shrink-0 flex-col gap-0 px-0 font-semibold tabular-nums shadow-none transition active:scale-95",
                    voted && "border-brand bg-brand text-primary hover:bg-brand/90 hover:text-primary",
                  )}
                >
                  <ChevronUp aria-hidden />
                  <span key={votes} className="duration-200 animate-in fade-in slide-in-from-bottom-1">
                    {votes}
                  </span>
                </Button>
              </m.li>
            ))}
          </ul>
        </MotionConfig>
      </LazyMotion>
    </Card>
  );
}
