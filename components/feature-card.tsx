import { ChevronUp } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { VotableFeature } from "@/lib/queries";

interface FeatureCardProps {
  feature: VotableFeature;
  onVote: () => void;
}

/** One request on a board. Also used by the demo board on the landing page. */
export function FeatureCard({ feature, onVote }: FeatureCardProps) {
  const { title, description, tag, voteCount, hasVoted } = feature;
  return (
    <Card className="flex items-start gap-4 border p-4 shadow-none transition-colors duration-300 sm:p-5">
      <Button
        type="button"
        variant={hasVoted ? "default" : "outline"}
        onClick={onVote}
        aria-pressed={hasVoted}
        aria-label={`Upvote ${title}, ${voteCount} ${voteCount === 1 ? "vote" : "votes"}`}
        className="h-[4.5rem] w-16 shrink-0 flex-col gap-0.5 border border-primary px-0 shadow-none transition hover:bg-primary hover:text-primary-foreground active:scale-95"
      >
        <ChevronUp aria-hidden />
        <span
          key={voteCount}
          className="text-base font-bold leading-none tabular-nums duration-200 animate-in fade-in slide-in-from-bottom-1"
        >
          {voteCount}
        </span>
        <span className="text-xs">{hasVoted ? "Voted" : "Vote"}</span>
      </Button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="break-words font-semibold">{title}</h3>
          <StatusBadge tag={tag} />
        </div>
        <p className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
    </Card>
  );
}
