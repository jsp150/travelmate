import Link from "next/link";
import { SearchX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="mx-auto mt-10 flex max-w-xl flex-col items-center rounded-[2rem] border border-line bg-white p-8 text-center shadow-soft">
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gray-100 text-ink">
        <SearchX className="h-6 w-6" />
      </div>
      <h1 className="mt-5 text-2xl font-bold text-ink">여행 정보가 비어 있어요</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        여행 국가, 도시, 일정과 예산을 입력하면 mock AI 결과를 확인할 수 있습니다.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-gray-800"
      >
        입력하러 가기
      </Link>
    </div>
  );
}
