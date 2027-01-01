import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { themeStyles } from "@/lib/board-themes";
import { getOwnedBoards } from "@/lib/queries";
import { CreateBoardForm } from "./create-board-form";

export const metadata: Metadata = { title: "Your boards | Shipright" };

export default async function DashboardPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();

  const boards = await getOwnedBoards(userId);

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Your boards</h1>
      <Card className="mt-6 border p-5 shadow-none sm:p-6">
        <CreateBoardForm />
      </Card>

      {boards.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed p-10 text-center">
          <h2 className="font-semibold">No boards yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Name your product above to create your first one.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {boards.map(({ id, title, url, theme, _count }) => {
            const { page, accent } = themeStyles[theme].preview;
            return (
              <li key={id} className="min-w-0">
                <Link
                  href={`/dashboard/${encodeURIComponent(url)}`}
                  className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Card className="flex items-center gap-4 border p-4 shadow-none transition-colors group-hover:border-primary/40">
                    <span
                      aria-hidden
                      className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-black/10"
                      style={{ backgroundColor: page }}
                    >
                      <span className="size-4 rounded-full" style={{ backgroundColor: accent }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{title}</span>
                      <span className="block text-sm text-muted-foreground">
                        {_count.features} {_count.features === 1 ? "request" : "requests"}
                      </span>
                    </span>
                    <ChevronRight
                      aria-hidden
                      className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    />
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
