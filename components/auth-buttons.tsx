"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

// Signed-out links are the default, so they are in the server HTML and still
// work while Clerk loads.
export function AuthButtons({ size }: { size?: "lg" }) {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return (
      <Button asChild size={size}>
        <Link href="/dashboard">Go to dashboard</Link>
      </Button>
    );
  }

  return (
    <>
      <Button asChild size={size} variant="ghost">
        <Link href="/sign-in">Sign in</Link>
      </Button>
      <Button asChild size={size}>
        <Link href="/sign-up">Create a board</Link>
      </Button>
    </>
  );
}

/** The main call to action. Signed-in visitors go straight to their boards. */
export function CreateBoardButton({ className }: { className?: string }) {
  const { isSignedIn } = useAuth();
  return (
    <Button asChild size="lg" className={className}>
      <Link href={isSignedIn ? "/dashboard" : "/sign-up"}>
        {isSignedIn ? "Go to dashboard" : "Collect feedback for free"}
      </Link>
    </Button>
  );
}
