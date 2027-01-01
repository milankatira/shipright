import { ChevronUp } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ThemeStyle } from "@/lib/board-themes";
import type { VotableFeature } from "@/lib/queries";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  feature: VotableFeature;
  styles: ThemeStyle;
  onVote: () => void;
}

/** One request on a board. Also used by the demo board on the landing page. */
export function FeatureCard({ feature, styles, onVote }: FeatureCardProps) {
  const { title, description, tag, voteCount, hasVoted } = feature;
  return (
    <Card
      className={cn(
        "flex items-start gap-4 border p-4 shadow-none transition-colors duration-300 sm:p-5",
        styles.card,
        styles.text,
      )}
    >
      <Button
        type="button"
        variant="outline"
        onClick={onVote}
        aria-pressed={hasVoted}
        aria-label={`Upvote ${title}, ${voteCount} ${voteCount === 1 ? "vote" : "votes"}`}
        className={cn(
          "h-14 w-12 shrink-0 flex-col gap-0 px-0 text-sm font-semibold tabular-nums shadow-none transition active:scale-95",
          hasVoted ? styles.voted : styles.vote,
        )}
      >
        <ChevronUp aria-hidden />
        <span
          key={voteCount}
          className="duration-200 animate-in fade-in slide-in-from-bottom-1"
        >
          {voteCount}
        </span>
      </Button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="break-words font-semibold">{title}</h3>
          <StatusBadge tag={tag} />
        </div>
        <p
          className={cn(
            "mt-1 whitespace-pre-line break-words text-sm leading-6",
            styles.muted,
          )}
        >
          {description}
        </p>
      </div>
    </Card>
  );
}
