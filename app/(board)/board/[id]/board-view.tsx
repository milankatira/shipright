"use client";

import { useEffect, useEffectEvent, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, useClerk, UserButton } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import { createFeature, setVote } from "@/action/features.action";
import { FeatureCard } from "@/components/feature-card";
import { FeatureForm } from "@/components/feature-form";
import { FeatureTabs, filterFeatures, type FeatureFilter } from "@/components/feature-tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { themeStyles } from "@/lib/board-themes";
import type { Board, VotableFeature } from "@/lib/queries";
import { session } from "@/lib/session";
import { cn } from "@/lib/utils";
import type { FeatureFormData } from "@/lib/validation";

interface BoardViewProps {
  board: Board;
  initialFeatures: VotableFeature[];
  /** Whether the server rendered this page for a signed-in user. */
  initiallySignedIn: boolean;
}

export function BoardView({ board, initialFeatures, initiallySignedIn }: BoardViewProps) {
  const [features, setFeatures] = useState(initialFeatures);
  const [pendingVotes, setPendingVotes] = useState<ReadonlySet<string>>(new Set());
  const [filter, setFilter] = useState<FeatureFilter>("ALL");
  const { isLoaded, userId } = useAuth();
  const { openSignIn } = useClerk();
  const { toast } = useToast();
  const pathname = usePathname();
  const isSignedIn = isLoaded ? Boolean(userId) : initiallySignedIn;
  const draftKey = `draft:${board.id}`;
  const voteKey = `vote:${board.id}`;
  const visible = filterFeatures(features, filter);

  /** Opens the login popup over the board and comes back to it afterwards. */
  const signIn = () =>
    openSignIn({
      withSignUp: true,
      forceRedirectUrl: pathname,
      signUpForceRedirectUrl: pathname,
    });

  const updateFeature = (id: string, change: Partial<VotableFeature>) =>
    setFeatures((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...change } : item)),
    );

  const handleSubmit = async (data: FeatureFormData) => {
    if (!isSignedIn) {
      session.set(draftKey, JSON.stringify(data));
      signIn();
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
    if (!isSignedIn) {
      session.set(voteKey, feature.id);
      signIn();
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

  // Finish the vote that made the visitor sign in.
  const finishVote = useEffectEvent(() => {
    const id = session.take(voteKey);
    const feature = features.find((item) => item.id === id);
    if (feature && !feature.hasVoted) void handleVote(feature);
  });
  useEffect(() => {
    if (!initiallySignedIn) return;
    const timer = setTimeout(finishVote);
    return () => clearTimeout(timer);
  }, [initiallySignedIn]);

  return (
    <div
      style={themeStyles[board.theme]}
      className="flex min-h-svh flex-col bg-background text-foreground"
    >
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="break-words text-3xl font-bold tracking-tight md:text-4xl">
              {board.title}
            </h1>
            <p className="mt-2 text-muted-foreground">
              Vote for what should be built next.
            </p>
          </div>
          <div className="flex h-9 shrink-0 items-center">
            {isSignedIn ? (
              <UserButton fallback={<Skeleton className="size-7 rounded-full" />} />
            ) : (
              <Button
                variant="outline"
                className="shadow-none"
                onClick={() => {
                  // They only asked to sign in, so drop any earlier vote.
                  session.take(voteKey);
                  signIn();
                }}
              >
                Sign in
              </Button>
            )}
          </div>
        </header>

        {board.allowUserToCreateFeature && (
          <Button asChild className="mt-5 h-11 lg:hidden">
            <a href="#suggest">
              <Plus aria-hidden />
              Suggest a feature
            </a>
          </Button>
        )}

        <div
          className={cn(
            "mt-8 grid items-start gap-8",
            board.allowUserToCreateFeature && "lg:grid-cols-[1fr_20rem]",
          )}
        >
          <section aria-label="Feature requests" className="min-w-0">
            {features.length > 0 && (
              <FeatureTabs features={features} value={filter} onChange={setFilter} />
            )}
            {visible.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {visible.map((feature) => (
                  <li key={feature.id} className="duration-300 animate-in fade-in">
                    <FeatureCard feature={feature} onVote={() => handleVote(feature)} />
                  </li>
                ))}
              </ul>
            ) : (
              <Card className="border border-dashed p-10 text-center shadow-none">
                <h2 className="font-semibold">No requests yet</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {board.allowUserToCreateFeature
                    ? "Be the first to suggest something."
                    : "Check back soon to vote on what's next."}
                </p>
              </Card>
            )}
          </section>

          {board.allowUserToCreateFeature && (
            <Card id="suggest" className="scroll-mt-6 border p-5 shadow-none lg:sticky lg:top-6">
              <h2 className="text-lg font-semibold">Suggest a feature</h2>
              <p className="mb-5 mt-1 text-sm text-muted-foreground">
                Others can vote on it once it&apos;s added.
              </p>
              <FeatureForm
                submitLabel="Add suggestion"
                onSubmit={handleSubmit}
                draftKey={draftKey}
              />
            </Card>
          )}
        </div>
      </main>
      <footer className="px-4 py-6 text-center text-sm text-muted-foreground">
        Powered by{" "}
        <Link href="/" className="font-medium text-foreground underline underline-offset-4">
          Shipright
        </Link>
      </footer>
    </div>
  );
}
