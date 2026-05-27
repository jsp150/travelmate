import { Skeleton } from "@/components/ui/Skeleton";

export function ResultSkeleton() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-36 w-full" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-56 w-full" />
        ))}
      </div>
    </main>
  );
}
