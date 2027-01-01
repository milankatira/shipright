import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { AuthSkeleton } from "../../auth-skeleton";

export const metadata: Metadata = { title: "Create your account | Shipright" };

// /welcome is only the fallback: people who came from a board carry a
// redirect_url and go back to it.
export default function Page() {
  return (
    <SignUp
      signInUrl="/sign-in"
      fallbackRedirectUrl="/welcome"
      fallback={<AuthSkeleton />}
    />
  );
}
