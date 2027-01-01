import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo className="text-base text-foreground" />
        <nav aria-label="Legal" className="flex gap-6">
          <Link href="/privacy" className="py-2 hover:text-foreground hover:underline">
            Privacy policy
          </Link>
          <Link href="/terms" className="py-2 hover:text-foreground hover:underline">
            Terms
          </Link>
        </nav>
        <p>&copy; {new Date().getFullYear()} Shipright</p>
      </div>
    </footer>
  );
}
