import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function Loading() {
  return (
    <div role="status" className="flex flex-col items-center text-center">
      <LoadingSpinner size="lg" />
      <h1 className="mt-6 text-xl font-bold tracking-tight">
        Setting up your account
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Your dashboard will open in a moment.
      </p>
    </div>
  );
}
