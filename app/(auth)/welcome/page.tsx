import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { ensureUser } from "@/lib/auth";

/** Saves the new user to our database, then opens the dashboard. */
export default async function WelcomePage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();

  await ensureUser(userId);
  redirect("/dashboard");
}
