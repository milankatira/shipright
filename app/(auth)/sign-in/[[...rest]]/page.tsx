import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { AuthSkeleton } from "../../auth-skeleton";

export const metadata: Metadata = { title: "Sign in | Shipright" };

// /welcome is only the fallback: people who came from a board carry a
// redirect_url and go back to it.
export default function Page() {
  return (
    <SignIn
      signUpUrl="/sign-up"
      fallbackRedirectUrl="/welcome"
      fallback={<AuthSkeleton />}
    />
  );
}
