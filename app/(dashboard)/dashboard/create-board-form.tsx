"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/action/post.action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { boardNameSchema } from "@/lib/validation";

export function CreateBoardForm() {
    const [isPending, setIsPending] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const name = boardNameSchema.safeParse(
            new FormData(e.currentTarget).get("boardName"),
        );
        if (!name.success) {
            toast({
                title: "Error",
                description: name.error.issues[0].message,
                variant: "destructive",
            });
            return;
        }

        setIsPending(true);
        try {
            const board = await createPost(name.data);
            toast({ title: "Success", description: "Board created successfully" });
            router.push(`/dashboard/${encodeURIComponent(board.url)}`);
        } catch {
            toast({
                title: "Error",
                description: "Failed to create board. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsPending(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-10">
            <Input
                name="boardName"
                aria-label="Board name"
                placeholder="your next unicorn name 🦄✨"
                required
                maxLength={80}
                className="mb-4 placeholder:opacity-50"
            />
            <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Creating..." : "Create Board"}
            </Button>
        </form>
    );
}
