import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/** Holds the form's place while Clerk loads, so the page doesn't jump. */
export function AuthSkeleton() {
  return (
    <Card
      role="status"
      aria-label="Loading"
      className="w-full max-w-[25rem] space-y-6 border p-8"
    >
      <div className="flex flex-col items-center gap-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-56" />
      </div>
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
    </Card>
  );
}
