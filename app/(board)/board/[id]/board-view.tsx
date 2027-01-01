"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import { createFeature, setVote } from "@/action/features.action";
import { FeatureCard } from "@/components/feature-card";
import { FeatureForm } from "@/components/feature-form";
import { FeatureTabs, filterFeatures, type FeatureFilter } from "@/components/feature-tabs";
import { SignInDialog } from "@/components/sign-in-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { themeStyles } from "@/lib/board-themes";
import type { Board, VotableFeature } from "@/lib/queries";
import { cn } from "@/lib/utils";
import type { FeatureFormData } from "@/lib/validation";

interface BoardViewProps {
  board: Board;
  initialFeatures: VotableFeature[];
}

export function BoardView({ board, initialFeatures }: BoardViewProps) {
  const [features, setFeatures] = useState(initialFeatures);
  const [pendingVotes, setPendingVotes] = useState<ReadonlySet<string>>(new Set());
  const [filter, setFilter] = useState<FeatureFilter>("ALL");
  const [showSignIn, setShowSignIn] = useState(false);
  const { userId } = useAuth();
  const { toast } = useToast();
  const styles = themeStyles[board.theme];
  const draftKey = `draft:${board.id}`;
  const visible = filterFeatures(features, filter);

  const updateFeature = (id: string, change: Partial<VotableFeature>) =>
    setFeatures((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...change } : item)),
    );

  const handleSubmit = async (data: FeatureFormData) => {
    if (!userId) {
      // Keep what they wrote: signing in leaves this page.
      try {
        sessionStorage.setItem(draftKey, JSON.stringify(data));
      } catch {
        // Storage can be blocked. They can still sign in.
      }
      setShowSignIn(true);
      return false;
    }

    try {
      const feature = await createFeature({ ...data, postId: board.id });
      setFeatures((prev) => [...prev, { ...feature, hasVoted: false }]);
      setFilter("ALL");
      toast({ title: "Suggestion added", description: feature.title });
      return true;
    } catch {
      toast({
        title: "Suggestion not added",
        description: "Check your connection and try again.",
        variant: "destructive",
      });
      return false;
    }
  };

  const handleVote = async (feature: VotableFeature) => {
    if (!userId) {
      setShowSignIn(true);
      return;
    }
    if (pendingVotes.has(feature.id)) return;

    const { id, hasVoted, voteCount } = feature;
    setPendingVotes((prev) => new Set(prev).add(id));
    // Show the vote at once, then settle on the server's count.
    updateFeature(id, {
      hasVoted: !hasVoted,
      voteCount: voteCount + (hasVoted ? -1 : 1),
    });
    try {
      updateFeature(id, await setVote(id, !hasVoted));
    } catch {
      updateFeature(id, { hasVoted, voteCount });
      toast({
        title: "Vote not saved",
        description: "Check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setPendingVotes((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  return (
    <div className={cn("flex min-h-svh flex-col", styles.page, styles.text)}>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 md:py-14">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h1 className="break-words text-3xl font-bold tracking-tight md:text-4xl">
              {board.title}
            </h1>
            <p className={cn("mt-2", styles.muted)}>
              Vote for what should be built next.
            </p>
          </div>
          {board.allowUserToCreateFeature && (
            <Button asChild className={cn("h-11 lg:hidden", styles.button)}>
              <a href="#suggest">
                <Plus aria-hidden />
                Suggest a feature
              </a>
            </Button>
          )}
        </header>

        <div
          className={cn(
            "mt-8 grid items-start gap-8",
            board.allowUserToCreateFeature && "lg:grid-cols-[1fr_20rem]",
          )}
        >
          <section aria-label="Feature requests" className="min-w-0">
            {features.length > 0 && (
              <FeatureTabs
                features={features}
                value={filter}
                onChange={setFilter}
                className={styles.tabs}
                tabClassName={styles.tab}
              />
            )}
            {visible.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {visible.map((feature) => (
                  <li key={feature.id} className="duration-300 animate-in fade-in">
                    <FeatureCard
                      feature={feature}
                      styles={styles}
                      onVote={() => handleVote(feature)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <Card className={cn("border border-dashed p-10 text-center shadow-none", styles.card, styles.text)}>
                <h2 className="font-semibold">No requests yet</h2>
                <p className={cn("mt-1 text-sm", styles.muted)}>
                  {board.allowUserToCreateFeature
                    ? "Be the first to suggest something."
                    : "Check back soon to vote on what's next."}
                </p>
              </Card>
            )}
          </section>

          {board.allowUserToCreateFeature && (
            <Card
              id="suggest"
              className={cn("scroll-mt-6 border p-5 shadow-none lg:sticky lg:top-6", styles.card, styles.text)}
            >
              <h2 className="text-lg font-semibold">Suggest a feature</h2>
              <p className={cn("mb-5 mt-1 text-sm", styles.muted)}>
                Others can vote on it once it&apos;s added.
              </p>
              <FeatureForm
                submitLabel="Add suggestion"
                onSubmit={handleSubmit}
                draftKey={draftKey}
                inputClassName={styles.input}
                errorClassName={styles.error}
                buttonClassName={styles.button}
              />
            </Card>
          )}
        </div>
      </main>
      <footer className={cn("px-4 py-6 text-center text-sm", styles.muted)}>
        Powered by{" "}
        <Link href="/" className={cn("font-medium underline underline-offset-4", styles.text)}>
          Shipright
        </Link>
      </footer>
      <SignInDialog open={showSignIn} onOpenChange={setShowSignIn} />
    </div>
  );
}
