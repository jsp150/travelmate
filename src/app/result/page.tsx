import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, Users, WalletCards } from "lucide-react";
import { BookingRecommendationFlow } from "@/components/BookingRecommendationFlow";
import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { ResultCard } from "@/components/ResultCard";
import { formatTripPeriod, getDisplayBudget, getTripResult } from "@/lib/trip";

type ResultPageProps = {
  searchParams: Promise<{
    country?: string;
    city?: string;
    departureDate?: string;
    returnDate?: string;
    budget?: string;
    travelers?: string;
    style?: string;
  }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const params = await searchParams;

  if (!params.country || !params.city) {
    return (
      <main>
        <Header />
        <EmptyState />
      </main>
    );
  }

  const result = getTripResult(params.country, params.city);
  const budget = getDisplayBudget(params.budget, params.style, params.travelers);
  const travelers = Math.max(Number(params.travelers || 1), 1);

  return (
    <main>
      <Header />
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-5 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          다시 입력하기
        </Link>

        <div className="mt-6 rounded-[2rem] border border-line bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-brand">
                {params.style || "여행"} 스타일 분석
              </span>
              <h1 className="mt-5 text-3xl font-bold text-ink sm:text-4xl">
                {params.country} {params.city} 여행 준비 리포트
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{result.overview}</p>
            </div>
            <div className="grid gap-3 text-sm text-gray-700 sm:grid-cols-2 lg:min-w-80 lg:grid-cols-1">
              <InfoItem icon={<MapPin className="h-4 w-4" />} label={`${result.destinationLabel} · ${params.city}`} />
              <InfoItem icon={<CalendarDays className="h-4 w-4" />} label={formatTripPeriod(params.departureDate, params.returnDate)} />
              <InfoItem icon={<WalletCards className="h-4 w-4" />} label={budget.label} />
              <InfoItem icon={<Users className="h-4 w-4" />} label={`${travelers}명 여행`} />
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[1.75rem] border border-line bg-gray-50 p-5">
            <h2 className="text-base font-bold text-ink">평균 날씨</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{result.weather}</p>
          </div>
          <div className="rounded-[1.75rem] border border-line bg-gray-50 p-5">
            <h2 className="text-base font-bold text-ink">추천 지역</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {result.recommendedAreas.map((area) => (
                <span key={area} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-gray-700">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <BookingRecommendationFlow
            flights={result.flightOptions}
            hotels={result.hotelOptions}
            addOns={result.addOns}
            itinerary={result.itinerary}
            plusPlanPrice={result.plusPlanPrice}
            travelers={travelers}
            departureDate={params.departureDate}
            returnDate={params.returnDate}
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {result.cards.map((card) => (
            <ResultCard key={card.id} card={card} />
          ))}
        </div>
      </section>
    </main>
  );
}

function InfoItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-gray-50 px-4 py-3">
      <span className="text-brand">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}
