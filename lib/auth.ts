import "server-only";

import { auth, currentUser } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { isPrismaError } from "@/lib/prisma-errors";

/** The caller's Clerk id, taken from the session and never from the client. */
export async function requireUserId(): Promise<string> {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  return userId;
}

/**
 * Mirrors the Clerk user into our database. Boards and votes are keyed by the
 * Clerk id, so a failure here is logged rather than blocking the user.
 */
export async function ensureUser(userId: string): Promise<void> {
  try {
    const existing = await prisma.user.findUnique({
      where: { externalId: userId },
      select: { id: true },
    });
    if (existing) return;

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress;
    if (!user || user.id !== userId || !email) return;

    await prisma.user.create({ data: { externalId: userId, email } });
  } catch (error) {
    // P2002: a parallel request already created the row, or an older account
    // used this email. Never re-link that account to the new Clerk id.
    if (!isPrismaError(error, "P2002")) {
      console.error("Error syncing user:", error);
    }
  }
}
