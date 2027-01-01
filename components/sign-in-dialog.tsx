"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SignInDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Asks a visitor to sign in, then brings them back to the same page. */
export function SignInDialog({ open, onOpenChange }: SignInDialogProps) {
  const query = `?redirect_url=${encodeURIComponent(usePathname())}`;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-2rem)] rounded-lg sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Sign in to take part</DialogTitle>
          <DialogDescription>
            An account keeps voting fair: one vote per person. You&apos;ll come
            right back to this board.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:space-x-0">
          <Button asChild variant="outline" className="sm:flex-1">
            <Link href={`/sign-in${query}`}>Sign in</Link>
          </Button>
          <Button asChild className="sm:flex-1">
            <Link href={`/sign-up${query}`}>Create account</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
