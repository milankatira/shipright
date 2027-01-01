"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronUp, Copy, Plus, Trash2 } from "lucide-react";
import { createFeature, deleteFeature, updateFeatureTag } from "@/action/features.action";
import { deletePost, updatePostAllowUserToCreateFeature, updatePostTheme } from "@/action/post.action";
import { ConfirmDelete } from "@/components/confirm-delete";
import { FeatureForm } from "@/components/feature-form";
import { FeatureTabs, filterFeatures, type FeatureFilter } from "@/components/feature-tabs";
import { ThemePicker } from "@/components/theme-picker";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { featureStatuses, featureTags } from "@/lib/feature-status";
import type { Board, Feature } from "@/lib/queries";
import { cn } from "@/lib/utils";
import type { FeatureFormData, FeatureTag, Theme } from "@/lib/validation";

const subscribeToNothing = () => () => {};

interface BoardSettingsProps {
  initialBoard: Board;
  initialFeatures: Feature[];
}

export function BoardSettings({ initialBoard, initialFeatures }: BoardSettingsProps) {
  const [board, setBoard] = useState(initialBoard);
  const [features, setFeatures] = useState(initialFeatures);
  const [filter, setFilter] = useState<FeatureFilter>("ALL");
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const visible = filterFeatures(features, filter);

  // The origin is only known in the browser, so it is empty during SSR.
  const origin = useSyncExternalStore(
    subscribeToNothing,
    () => window.location.origin,
    () => "",
  );
  const publicPath = `/board/${encodeURIComponent(board.url)}`;
  const publicUrl = `${origin}${publicPath}`;

  const showError = (title: string) =>
    toast({
      title,
      description: "Check your connection and try again.",
      variant: "destructive",
    });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      toast({ title: "Link copied" });
    } catch {
      toast({
        title: "Link not copied",
        description: "Select the link and copy it yourself.",
        variant: "destructive",
      });
    }
  };

  // Settings change on screen at once and go back if saving fails.
  const handleThemeChange = async (theme: Theme) => {
    const previous = board.theme;
    setBoard((prev) => ({ ...prev, theme }));
    try {
      await updatePostTheme(board.id, theme);
    } catch {
      setBoard((prev) => ({ ...prev, theme: previous }));
      showError("Theme not saved");
    }
  };

  const handleAllowChange = async (allow: boolean) => {
    setBoard((prev) => ({ ...prev, allowUserToCreateFeature: allow }));
    try {
      await updatePostAllowUserToCreateFeature(board.id, allow);
    } catch {
      setBoard((prev) => ({ ...prev, allowUserToCreateFeature: !allow }));
      showError("Setting not saved");
    }
  };

  const setTag = (id: string, tag: FeatureTag) =>
    setFeatures((prev) =>
      prev.map((feature) => (feature.id === id ? { ...feature, tag } : feature)),
    );

  const handleTagChange = async ({ id, tag: previous }: Feature, tag: FeatureTag) => {
    setTag(id, tag);
    try {
      await updateFeatureTag(id, tag);
    } catch {
      setTag(id, previous);
      showError("Status not saved");
    }
  };

  const handleAdd = async (data: FeatureFormData) => {
    try {
      const feature = await createFeature({ ...data, postId: board.id });
      setFeatures((prev) => [...prev, feature]);
      setFilter("ALL");
      setIsAdding(false);
      toast({ title: "Request added", description: feature.title });
      return true;
    } catch {
      showError("Request not added");
      return false;
    }
  };

  const handleDeleteFeature = async (id: string) => {
    try {
      await deleteFeature(id);
      setFeatures((prev) => prev.filter((feature) => feature.id !== id));
      toast({ title: "Request deleted" });
      return true;
    } catch {
      showError("Request not deleted");
      return false;
    }
  };

  const handleDeleteBoard = async () => {
    try {
      await deletePost(board.id);
      toast({ title: "Board deleted", description: board.title });
      router.replace("/dashboard");
      return true;
    } catch {
      showError("Board not deleted");
      return false;
    }
  };

  const addButton = (
    <Button onClick={() => setIsAdding(true)}>
      <Plus aria-hidden />
      Add request
    </Button>
  );

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="-ml-3 text-muted-foreground">
        <Link href="/dashboard">
          <ArrowLeft aria-hidden />
          Your boards
        </Link>
      </Button>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="min-w-0 break-words text-3xl font-bold tracking-tight">{board.title}</h1>
        <Button asChild variant="outline" className="shadow-none">
          <Link href={publicPath} target="_blank">
            Open public board
            <ArrowUpRight aria-hidden />
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
        <section aria-labelledby="requests" className="min-w-0">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="requests" className="text-xl font-semibold">Requests</h2>
            {features.length > 0 && addButton}
          </div>

          {features.length === 0 ? (
            <Card className="border border-dashed p-10 text-center shadow-none">
              <h3 className="font-semibold">No requests yet</h3>
              <p className="mx-auto mb-5 mt-1 max-w-sm text-sm text-muted-foreground">
                Add a few ideas so people have something to vote on, then share
                your public link.
              </p>
              {addButton}
            </Card>
          ) : (
            <>
              <FeatureTabs features={features} value={filter} onChange={setFilter} className="bg-accent" />
              {visible.length === 0 && (
                <p className="mt-4 rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
                  No requests with this status.
                </p>
              )}
              <ul className="mt-4 space-y-3">
                {visible.map((feature) => (
                  <li key={feature.id} className="duration-300 animate-in fade-in">
                    <Card className="border p-4 shadow-none sm:p-5">
                      <div className="flex items-start gap-4">
                        <p className="flex w-10 shrink-0 flex-col items-center font-semibold tabular-nums">
                          <ChevronUp aria-hidden className="size-4 text-muted-foreground" />
                          {feature.voteCount}
                          <span className="sr-only"> votes</span>
                        </p>
                        <div className="min-w-0 flex-1">
                          <h3 className="break-words font-semibold">{feature.title}</h3>
                          <p className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-muted-foreground">
                            {feature.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between gap-2">
                            <Select
                              value={feature.tag}
                              onValueChange={(tag) => handleTagChange(feature, tag as FeatureTag)}
                            >
                              <SelectTrigger aria-label={`Status of ${feature.title}`} className="w-40 shadow-none">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {featureTags.map((tag) => (
                                  <SelectItem key={tag} value={tag}>
                                    <span className="flex items-center gap-2">
                                      <span aria-hidden className={cn("size-2 rounded-full", featureStatuses[tag].dot)} />
                                      {featureStatuses[tag].label}
                                    </span>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <ConfirmDelete
                              title={`Delete "${feature.title}"?`}
                              description="The request and its votes will be deleted for good."
                              confirmLabel="Delete request"
                              onConfirm={() => handleDeleteFeature(feature.id)}
                            >
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label={`Delete ${feature.title}`}
                                className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                              >
                                <Trash2 />
                              </Button>
                            </ConfirmDelete>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <Card className="border p-5 shadow-none lg:sticky lg:top-24">
          <Label htmlFor="publicUrl" className="text-base font-semibold">Public link</Label>
          <div className="mt-3 flex gap-2">
            <Input
              id="publicUrl"
              value={publicUrl}
              readOnly
              onFocus={(event) => event.currentTarget.select()}
              className="shadow-none"
            />
            <Button variant="outline" size="icon" onClick={handleCopy} aria-label="Copy public link" className="shrink-0 shadow-none">
              <Copy />
            </Button>
          </div>

          <Separator className="my-5" />
          <h2 className="mb-3 font-semibold">Theme</h2>
          <ThemePicker value={board.theme} onChange={handleThemeChange} />

          <Separator className="my-5" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <Label htmlFor="allowSuggestions" className="text-base font-semibold">Let users suggest features</Label>
              <p id="allowSuggestions-help" className="mt-1 text-sm text-muted-foreground">
                When off, people can only vote.
              </p>
            </div>
            <Switch
              id="allowSuggestions"
              aria-describedby="allowSuggestions-help"
              checked={board.allowUserToCreateFeature}
              onCheckedChange={handleAllowChange}
            />
          </div>

          <Separator className="my-5" />
          <ConfirmDelete
            title={`Delete "${board.title}"?`}
            description="The board, its requests and all votes will be deleted for good, and the public link will stop working."
            confirmLabel="Delete board"
            onConfirm={handleDeleteBoard}
          >
            <Button variant="ghost" className="-ml-3 text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 aria-hidden />
              Delete board
            </Button>
          </ConfirmDelete>
        </Card>
      </div>

      <Dialog open={isAdding} onOpenChange={setIsAdding}>
        <DialogContent className="max-w-[calc(100%-2rem)] rounded-lg sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add a request</DialogTitle>
            <DialogDescription>It appears on your public board right away.</DialogDescription>
          </DialogHeader>
          <FeatureForm submitLabel="Add request" onSubmit={handleAdd} />
        </DialogContent>
      </Dialog>
    </>
  );
}
