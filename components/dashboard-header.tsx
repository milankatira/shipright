import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Logo } from "@/components/logo";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/dashboard"
          aria-label="Shipright, your boards"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>
        <UserButton fallback={<Skeleton className="size-7 rounded-full" />} />
      </div>
    </header>
  );
}
