export function HeroSection() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-8 px-5 pb-8 pt-6 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-12 lg:pt-10">
      <div className="flex flex-col justify-center">
        <span className="mb-5 w-fit rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-brand">
          AI 여행 준비 도우미
        </span>
        <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-ink sm:text-5xl lg:text-6xl">
          여행 준비와 절약 전략을 한 번에 정리하세요
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          TripMate AI는 여행 국가, 예산, 일정, 스타일을 바탕으로 항공권 절약 팁부터 숙소 지역,
          준비 서류와 체크리스트까지 깔끔하게 정리해주는 여행 준비 MVP입니다.
        </p>
      </div>
      <div className="rounded-[2rem] border border-line bg-white p-5 shadow-soft sm:p-6">
        <div className="grid gap-4">
          {[
            ["항공권", "날짜와 공항 조합별 절약 포인트"],
            ["숙소", "동선과 예산을 고려한 추천 지역"],
            ["준비물", "서류, 앱, 결제 수단 체크리스트"]
          ].map(([title, body]) => (
            <div key={title} className="rounded-3xl border border-gray-100 bg-gray-50 p-5">
              <p className="text-sm font-semibold text-ink">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
