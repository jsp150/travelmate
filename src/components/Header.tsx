import Link from "next/link";
import { Plane } from "lucide-react";

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-ink">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-white shadow-soft">
          <Plane className="h-4 w-4" />
        </span>
        TripMate AI
      </Link>
      <span className="hidden rounded-full border border-line px-4 py-2 text-sm font-medium text-muted sm:inline-flex">
        Mock AI MVP
      </span>
    </header>
  );
}
