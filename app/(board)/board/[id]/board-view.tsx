"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronUp } from "lucide-react";
import { useForm } from "react-hook-form";
import { createFeature, setVote } from "@/action/features.action";
import { AuthModal } from "@/components/auth-modal";
import { useToast } from "@/hooks/use-toast";
import { themeStyles } from "@/lib/board-themes";
import type { Board, VotableFeature } from "@/lib/queries";
import { featureFormSchema, type FeatureFormData } from "@/lib/validation";

interface BoardViewProps {
  board: Board;
  initialFeatures: VotableFeature[];
}

export function BoardView({ board, initialFeatures }: BoardViewProps) {
  const [features, setFeatures] = useState(initialFeatures);
  const [pendingVotes, setPendingVotes] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { userId } = useAuth();
  const { toast } = useToast();
  const styles = themeStyles[board.theme];
  const form = useForm<FeatureFormData>({
    resolver: zodResolver(featureFormSchema),
    defaultValues: { title: "", description: "" },
  });
  const isLoading = form.formState.isSubmitting;

  const handleSubmit = async (data: FeatureFormData) => {
    if (!userId) {
      setShowAuthModal(true);
      return;
    }

    try {
      const feature = await createFeature({ ...data, postId: board.id });
      setFeatures((prev) => [...prev, { ...feature, hasVoted: false }]);
      form.reset();
    } catch {
      toast({
        title: "Error",
        description: "Could not add your suggestion. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleVote = async (feature: VotableFeature) => {
    if (!userId) {
      setShowAuthModal(true);
      return;
    }

    setPendingVotes((prev) => new Set(prev).add(feature.id));
    try {
      const result = await setVote(feature.id, !feature.hasVoted);
      setFeatures((prev) =>
        prev.map((item) =>
          item.id === feature.id ? { ...item, ...result } : item,
        ),
      );
    } catch {
      toast({
        title: "Error",
        description: "Could not save your vote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setPendingVotes((prev) => {
        const next = new Set(prev);
        next.delete(feature.id);
        return next;
      });
    }
  };

  return (
    <>
      <div className={`${styles.background} min-h-screen w-full`}>
        <div className={`p-6 max-w-[1000px] mx-auto min-h-screen`}>
          <h1 className={`font-bold text-2xl ${styles.text}`}>{board.title}</h1>
          <div className={`py-6 px-0 mb-8`}>
            <div className='flex flex-col md:flex-row gap-4 w-full'>
              {board.allowUserToCreateFeature && (
                <div className={`rounded-xl shadow-md p-6 max-w-xl mb-8 w-full md:w-2/5 backdrop-blur-sm
                  ${styles.container} h-fit`}>
                  <div className="mb-6">
                    <h2 className={`text-xl font-semibold ${styles.text}`}>
                      Suggest a Feature
                    </h2>
                    <p className={`text-sm mt-1 ${styles.secondaryText}`}>
                      Share your ideas for improving this product
                    </p>
                  </div>

                  <form onSubmit={form.handleSubmit(handleSubmit)}>
                    <div>
                      <label htmlFor="title" className={`block text-sm font-medium mb-1 ${styles.text}`}>
                        Title
                      </label>
                      <input
                        id="title"
                        {...form.register('title')}
                        type="text"
                        className={`mt-1 block w-full rounded-lg border border-gray-700 px-3 py-2 shadow-sm
                        ${styles.input}
                      `}
                        placeholder="Title"
                      />
                      {form.formState.errors.title && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.title.message}</p>
                      )}
                    </div>
                    <div className="mt-4">
                      <label htmlFor="description" className={`block text-sm font-medium mb-1 ${styles.text}`}>
                        Description
                      </label>
                      <textarea
                        id="description"
                        {...form.register('description')}
                        rows={3}
                        className={`mt-1 block w-full rounded-lg border border-gray-700 px-3 py-2 shadow-sm
                        ${styles.input}
                      `}
                        placeholder="Description"
                      />
                      {form.formState.errors.description && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.description.message}</p>
                      )}
                    </div>
                    <div className="mt-4">
                      <button
                        type="submit"
                        className={`inline-flex items-center px-4 py-2 rounded-lg shadow-sm text-sm font-bold w-full justify-center
                        ${styles.button}
                        transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
                        disabled={isLoading}
                      >
                        {isLoading ? 'Creating...' : 'Create Feature'}
                      </button>
                    </div>
                  </form>

                  <div className="mt-6 text-center">
                    <p className={`text-xs ${styles.secondaryText}`}>
                      Powered by{' '}
                      <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`font-medium underline
                          ${board.theme === 'DARK' ? 'text-white' : 'text-black'}`}
                      >
                        Shipright
                      </a>
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-4 w-full md:w-3/5">
                {features.map((feature) => (
                  <div
                    key={feature.id}
                    className={`rounded-xl shadow-md p-6 backdrop-blur-sm ${styles.container}
                    transition-transform duration-200 ease-in-out`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className={`text-lg font-semibold ${styles.text}`}>
                          {feature.title}
                        </h3>
                        <p className={`mt-2 text-sm ${styles.secondaryText}`}>
                          {feature.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleVote(feature)}
                        disabled={pendingVotes.has(feature.id)}
                        aria-pressed={feature.hasVoted}
                        aria-label={`Upvote ${feature.title}, ${feature.voteCount} votes`}
                        className={`flex items-center flex-col gap-2 px-3 py-2 rounded-lg text-sm
                          ${feature.hasVoted
                            ? styles.upvoteButton.active
                            : styles.upvoteButton.default}
                          transition-all duration-200 ease-in-out`}
                      >
                        <ChevronUp
                          className={`transition-transform duration-200 ease-in-out`}
                        />
                        <span>
                          {feature.voteCount}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  )
}
