"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/action/post.action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { boardNameSchema } from "@/lib/validation";

export function CreateBoardForm() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = boardNameSchema.safeParse(
      new FormData(event.currentTarget).get("boardName"),
    );
    if (!name.success) {
      setError(name.error.issues[0].message);
      return;
    }

    setError(null);
    setIsPending(true);
    try {
      const board = await createPost(name.data);
      // Stay pending: the button should not come back while the page changes.
      router.push(`/dashboard/${encodeURIComponent(board.url)}`);
    } catch {
      setError("The board wasn't created. Check your connection and try again.");
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Label htmlFor="boardName">Product name</Label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <Input
          id="boardName"
          name="boardName"
          placeholder="Your next unicorn"
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "boardName-error" : undefined}
          className="h-10 bg-background shadow-none"
        />
        <Button type="submit" className="h-10" disabled={isPending}>
          {isPending && <LoadingSpinner size="sm" />}
          Create board
        </Button>
      </div>
      {error && (
        <p id="boardName-error" role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
