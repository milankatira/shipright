import { DashboardHeader } from "@/components/dashboard-header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-secondary/60">
      <DashboardHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-12">{children}</main>
    </div>
  );
}
