"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  Clock3,
  CreditCard,
  ExternalLink,
  Hotel,
  MapPinned,
  Plane,
  TrainFront,
  X
} from "lucide-react";
import type { AddOnOption, FlightOption, HotelOption, ItineraryDay } from "@/types/trip";

type BookingRecommendationFlowProps = {
  flights: FlightOption[];
  hotels: HotelOption[];
  addOns: AddOnOption[];
  itinerary: ItineraryDay[];
  plusPlanPrice: number;
  travelers: number;
  departureDate?: string;
  returnDate?: string;
};

type Step = "flight" | "hotel" | "summary";

export function BookingRecommendationFlow({
  flights,
  hotels,
  addOns,
  itinerary,
  plusPlanPrice,
  travelers,
  departureDate,
  returnDate
}: BookingRecommendationFlowProps) {
  const [step, setStep] = useState<Step>("flight");
  const [selectedFlightId, setSelectedFlightId] = useState(flights[0]?.id || "");
  const [selectedHotelId, setSelectedHotelId] = useState(hotels[0]?.id || "");
  const [hasPlus, setHasPlus] = useState(false);
  const [showItinerary, setShowItinerary] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");

  const nights = getNightCount(departureDate, returnDate);
  const tripDays = getTripDayCount(departureDate, returnDate);
  const selectedFlight = flights.find((flight) => flight.id === selectedFlightId) || flights[0];
  const selectedHotel = hotels.find((hotel) => hotel.id === selectedHotelId) || hotels[0];

  const detailedItinerary = useMemo(
    () => buildDetailedItinerary(itinerary, tripDays, selectedHotel),
    [itinerary, selectedHotel, tripDays]
  );

  const price = useMemo(() => {
    const flightTotal = (selectedFlight?.price || 0) * travelers;
    const hotelTotal = (selectedHotel?.pricePerNight || 0) * nights;
    const addOnTotal = addOns.reduce((sum, addOn) => sum + addOn.price * (addOn.perPerson ? travelers : 1), 0);
    const plusTotal = hasPlus ? plusPlanPrice : 0;

    return {
      flightTotal,
      hotelTotal,
      addOnTotal,
      plusTotal,
      grandTotal: flightTotal + hotelTotal + addOnTotal + plusTotal
    };
  }, [addOns, hasPlus, nights, plusPlanPrice, selectedFlight?.price, selectedHotel?.pricePerNight, travelers]);

  function completePayment() {
    setHasPlus(true);
    setIsPaymentOpen(false);
    setShowItinerary(false);
    setPaymentMessage("결제가 완료되었습니다. 이제 Plus 일정 추천 서비스를 이용할 수 있습니다.");
  }

  return (
    <section className="rounded-[2rem] border border-blue-100 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-brand">예약 추천 플로우</span>
          <h2 className="mt-5 text-2xl font-bold text-ink">항공권과 호텔을 선택해 최종 예상가를 확인하세요</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            항공권 1개와 호텔 1개를 선택하면 {travelers}명, {nights}박 {tripDays}일 기준으로 부가 서비스까지 합산합니다.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold text-muted sm:min-w-96">
          <StepPill active={step === "flight"} done={step !== "flight"} label="1. 항공권" />
          <StepPill active={step === "hotel"} done={step === "summary"} label="2. 호텔" />
          <StepPill active={step === "summary"} label="3. 합계" />
        </div>
      </div>

      {step === "flight" ? (
        <div className="mt-6">
          <OptionHeader icon={<Plane className="h-5 w-5" />} title="항공권 3개 중 하나를 선택하세요" />
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {flights.map((flight) => (
              <button key={flight.id} type="button" onClick={() => setSelectedFlightId(flight.id)} className="text-left">
                <FlightCard flight={flight} selected={flight.id === selectedFlightId} />
              </button>
            ))}
          </div>
          <FlowActions onNext={() => setStep("hotel")} nextLabel="다음: 호텔 선택" />
        </div>
      ) : null}

      {step === "hotel" ? (
        <div className="mt-6">
          <OptionHeader icon={<Hotel className="h-5 w-5" />} title={`호텔 3개 중 하나를 선택하세요 · ${nights}박 기준`} />
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {hotels.map((hotelOption) => (
              <button key={hotelOption.id} type="button" onClick={() => setSelectedHotelId(hotelOption.id)} className="text-left">
                <HotelCard hotel={hotelOption} selected={hotelOption.id === selectedHotelId} nights={nights} />
              </button>
            ))}
          </div>
          <FlowActions onBack={() => setStep("flight")} onNext={() => setStep("summary")} nextLabel="최종 가격 보기" />
        </div>
      ) : null}

      {step === "summary" ? (
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[1.75rem] border border-line bg-gray-50 p-5">
            <OptionHeader icon={<BadgeCheck className="h-5 w-5" />} title="선택한 조합" />
            <div className="mt-4 space-y-3">
              {selectedFlight ? <SummaryRow label={`${selectedFlight.airline} · ${selectedFlight.route}`} value={price.flightTotal} link={selectedFlight.link} /> : null}
              {selectedHotel ? <SummaryRow label={`${selectedHotel.name} · ${nights}박`} value={price.hotelTotal} link={selectedHotel.link} /> : null}
              {addOns.map((addOn) => (
                <SummaryRow
                  key={addOn.id}
                  label={`${addOn.title}${addOn.perPerson ? ` · ${travelers}명` : ""}`}
                  value={addOn.price * (addOn.perPerson ? travelers : 1)}
                />
              ))}
              {hasPlus ? <SummaryRow label="TripMate Plus 이용권" value={price.plusTotal} /> : null}
            </div>
            <div className="mt-5 rounded-3xl bg-ink p-5 text-white">
              <p className="text-sm font-semibold text-gray-300">최종 예상 합계</p>
              <p className="mt-2 text-3xl font-extrabold">{price.grandTotal.toLocaleString("ko-KR")}원</p>
            </div>
            <FlowActions onBack={() => setStep("hotel")} />
          </div>

          <div className="rounded-[1.75rem] border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink">TripMate Plus 일정 추천</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  결제 후 선택한 호텔 위치를 기준으로 교통수단과 관광지 이동 방법까지 포함한 {tripDays}일 일정을 제공합니다.
                </p>
              </div>
            </div>

            {paymentMessage ? (
              <div className="mt-4 rounded-2xl border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-brand">
                {paymentMessage}
              </div>
            ) : null}

            <div className="mt-4 rounded-3xl bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-ink">Plus 이용권</span>
                <span className="text-lg font-extrabold text-brand">{plusPlanPrice.toLocaleString("ko-KR")}원</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (hasPlus) {
                    setPaymentMessage("이미 결제가 완료되었습니다. 일정 추천 서비스를 이용할 수 있습니다.");
                    return;
                  }
                  setIsPaymentOpen(true);
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-gray-800"
              >
                <CreditCard className="h-4 w-4" />
                {hasPlus ? "Plus 결제 완료" : "Plus 이용권 결제하기"}
              </button>
              <button
                type="button"
                disabled={!hasPlus}
                onClick={() => setShowItinerary(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-bold text-ink transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-muted"
              >
                일정 추천 해주기
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {showItinerary ? (
              <DetailedItinerary days={detailedItinerary} hotel={selectedHotel} />
            ) : (
              <div className="mt-4 rounded-3xl border border-dashed border-blue-200 bg-white/70 p-5 text-sm leading-6 text-muted">
                일정은 아직 잠겨 있습니다. Plus 결제 후 버튼을 누르면 선택한 호텔 기준의 상세 일정이 열립니다.
              </div>
            )}
          </div>
        </div>
      ) : null}

      {isPaymentOpen ? (
        <PaymentModal price={plusPlanPrice} onClose={() => setIsPaymentOpen(false)} onPay={completePayment} />
      ) : null}
    </section>
  );
}

function DetailedItinerary({ days, hotel }: { days: DetailedDay[]; hotel?: HotelOption }) {
  return (
    <div className="mt-4 space-y-4">
      <div className="rounded-3xl bg-white p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-brand">
            <Hotel className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-ink">선택 호텔 기준</p>
            <p className="mt-1 text-sm leading-6 text-muted">
              {hotel?.name || "선택 호텔"} · {hotel?.area || "중심 지역"} 주변 대중교통과 도보 이동을 우선으로 구성했습니다.
            </p>
          </div>
        </div>
      </div>

      {days.map((day) => (
        <article key={day.day} className="rounded-3xl bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-brand">{day.day}</p>
              <h4 className="mt-1 font-bold text-ink">{day.title}</h4>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-brand">{day.totalTime}</span>
          </div>

          <div className="mt-4 space-y-3">
            {day.stops.map((stop, index) => (
              <div key={`${day.day}-${stop.place}`} className="grid grid-cols-[2rem_1fr] gap-3">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  {index < day.stops.length - 1 ? <span className="h-full w-px bg-line" /> : null}
                </div>
                <div className="rounded-2xl border border-line bg-gray-50 p-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-bold text-ink">{stop.place}</p>
                      <p className="mt-1 text-sm leading-6 text-muted">{stop.activity}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-muted ring-1 ring-line">
                      <Clock3 className="h-3.5 w-3.5" />
                      {stop.time}
                    </div>
                  </div>
                  <div className="mt-3 grid gap-2 text-sm leading-6 text-muted sm:grid-cols-2">
                    <p className="flex gap-2">
                      <TrainFront className="mt-1 h-4 w-4 shrink-0 text-brand" />
                      {stop.transport}
                    </p>
                    <p className="flex gap-2">
                      <MapPinned className="mt-1 h-4 w-4 shrink-0 text-brand" />
                      {stop.route}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function PaymentModal({ price, onClose, onPay }: { price: number; onClose: () => void; onPay: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/40 px-4 py-6">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-brand">TripMate Plus</p>
            <h3 className="mt-1 text-2xl font-bold text-ink">결제하기</h3>
            <p className="mt-2 text-sm leading-6 text-muted">결제 버튼을 누르면 mock 결제가 완료되고 일정 추천 기능이 열립니다.</p>
          </div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-2xl border border-line text-muted transition hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-3xl bg-gray-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-ink">Plus 이용권</span>
            <span className="text-xl font-extrabold text-ink">{price.toLocaleString("ko-KR")}원</span>
          </div>
          <div className="mt-4 grid gap-3">
            <label className="block">
              <span className="text-xs font-bold text-muted">카드 번호</span>
              <input className="mt-2 h-11 w-full rounded-2xl border border-line bg-white px-4 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-blue-100" value="4242 4242 4242 4242" readOnly />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-bold text-muted">만료일</span>
                <input className="mt-2 h-11 w-full rounded-2xl border border-line bg-white px-4 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-blue-100" value="12/29" readOnly />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">CVC</span>
                <input className="mt-2 h-11 w-full rounded-2xl border border-line bg-white px-4 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-blue-100" value="123" readOnly />
              </label>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onPay}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-gray-800"
        >
          <CreditCard className="h-4 w-4" />
          결제하기
        </button>
      </div>
    </div>
  );
}

function StepPill({ active, done = false, label }: { active: boolean; done?: boolean; label: string }) {
  return (
    <div className={`rounded-2xl px-3 py-3 ${active ? "bg-ink text-white" : done ? "bg-blue-50 text-brand" : "bg-gray-100 text-muted"}`}>
      {label}
    </div>
  );
}

function OptionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-brand">{icon}</span>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
    </div>
  );
}

function FlightCard({ flight, selected }: { flight: FlightOption; selected: boolean }) {
  return (
    <div className={`h-full rounded-3xl border p-4 transition ${selected ? "border-brand bg-blue-50" : "border-line bg-white hover:border-blue-200"}`}>
      <CardBadge selected={selected} badge={flight.badge} />
      <p className="mt-4 text-sm font-semibold text-muted">{flight.airline}</p>
      <h4 className="mt-1 font-bold text-ink">{flight.route}</h4>
      <p className="mt-2 text-sm text-muted">{flight.time}</p>
      <p className="mt-4 text-xl font-extrabold text-ink">{flight.price.toLocaleString("ko-KR")}원</p>
    </div>
  );
}

function HotelCard({ hotel, selected, nights }: { hotel: HotelOption; selected: boolean; nights: number }) {
  return (
    <div className={`h-full rounded-3xl border p-4 transition ${selected ? "border-brand bg-blue-50" : "border-line bg-white hover:border-blue-200"}`}>
      <CardBadge selected={selected} badge={hotel.badge} />
      <p className="mt-4 text-sm font-semibold text-muted">{hotel.area}</p>
      <h4 className="mt-1 font-bold text-ink">{hotel.name}</h4>
      <p className="mt-2 text-sm text-muted">1박 {hotel.pricePerNight.toLocaleString("ko-KR")}원</p>
      <p className="mt-4 text-xl font-extrabold text-ink">{(hotel.pricePerNight * nights).toLocaleString("ko-KR")}원</p>
    </div>
  );
}

function CardBadge({ selected, badge }: { selected: boolean; badge?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-700 ring-1 ring-line">{badge || "후보"}</span>
      {selected ? (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
          <Check className="h-4 w-4" />
        </span>
      ) : null}
    </div>
  );
}

function FlowActions({ onBack, onNext, nextLabel }: { onBack?: () => void; onNext?: () => void; nextLabel?: string }) {
  return (
    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      {onBack ? (
        <button type="button" onClick={onBack} className="rounded-2xl border border-line bg-white px-5 py-3 text-sm font-bold text-ink transition hover:border-brand hover:text-brand">
          이전
        </button>
      ) : null}
      {onNext ? (
        <button type="button" onClick={onNext} className="flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-gray-800">
          {nextLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

function SummaryRow({ label, value, link }: { label: string; value: number; link?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">{label}</p>
        {link ? (
          <a href={link} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand">
            구매 링크
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : null}
      </div>
      <p className="shrink-0 text-sm font-extrabold text-ink">{value.toLocaleString("ko-KR")}원</p>
    </div>
  );
}

type DetailedDay = {
  day: string;
  title: string;
  totalTime: string;
  stops: {
    place: string;
    activity: string;
    time: string;
    transport: string;
    route: string;
  }[];
};

function buildDetailedItinerary(source: ItineraryDay[], tripDays: number, hotel?: HotelOption): DetailedDay[] {
  const hotelArea = hotel?.area || "숙소 주변";
  const safeDays = Array.from({ length: tripDays }, (_, index) => source[index] || createFallbackDay(index + 1));

  return safeDays.map((day, dayIndex) => {
    const places = normalizeStops(day.items, dayIndex);

    return {
      day: `${dayIndex + 1}일차`,
      title: day.title,
      totalTime: dayIndex === 0 ? "약 4-5시간" : dayIndex === safeDays.length - 1 ? "약 3-4시간" : "약 6-7시간",
      stops: places.map((place, index) => ({
        place,
        activity: getActivityText(place, index, dayIndex),
        time: getTimeSlot(index, dayIndex, safeDays.length),
        transport: getTransportText(hotelArea, place, index),
        route: getRouteText(hotelArea, place, index)
      }))
    };
  });
}

function normalizeStops(items: string[], dayIndex: number) {
  const defaults = dayIndex === 0 ? ["호텔 체크인", "숙소 주변 식사", "야경 산책"] : ["대표 관광지", "현지 맛집", "쇼핑 거리"];
  return [...items, ...defaults].slice(0, 3);
}

function createFallbackDay(dayNumber: number): ItineraryDay {
  return {
    day: `${dayNumber}일차`,
    title: dayNumber === 1 ? "도착과 숙소 주변 적응" : "추천 관광지와 식사 동선",
    items: dayNumber === 1 ? ["호텔 체크인", "숙소 주변 식사", "가벼운 산책"] : ["대표 관광지", "현지 맛집", "카페 또는 쇼핑"]
  };
}

function getActivityText(place: string, index: number, dayIndex: number) {
  if (index === 0 && dayIndex === 0) {
    return "도착 직후 짐을 맡기거나 체크인하고 이동 동선을 가볍게 시작합니다.";
  }

  if (index === 2) {
    return "이전 장소와 가까운 곳으로 배치해 이동 피로를 줄이고 여유 시간을 확보합니다.";
  }

  return `${place} 중심으로 관람, 식사, 휴식 시간을 균형 있게 배치합니다.`;
}

function getTimeSlot(index: number, dayIndex: number, totalDays: number) {
  if (dayIndex === 0) {
    return ["도착 후", "오후", "저녁"][index] || "저녁";
  }

  if (dayIndex === totalDays - 1) {
    return ["오전", "점심", "출발 전"][index] || "출발 전";
  }

  return ["오전", "점심-오후", "저녁"][index] || "저녁";
}

function getTransportText(hotelArea: string, place: string, index: number) {
  if (index === 0) {
    return `${hotelArea} 숙소에서 도보 또는 지하철 1회 이동`;
  }

  if (place.includes("공항")) {
    return "공항철도 또는 리무진 버스 이용";
  }

  return "지하철 또는 버스 이동 후 도보 10분 이내";
}

function getRouteText(hotelArea: string, place: string, index: number) {
  if (index === 0) {
    return `${hotelArea} → ${place}`;
  }

  return `이전 장소 → ${place}`;
}

function getNightCount(departureDate?: string, returnDate?: string) {
  if (!departureDate || !returnDate) {
    return 2;
  }

  const departure = new Date(departureDate);
  const returning = new Date(returnDate);
  const diff = returning.getTime() - departure.getTime();
  const nights = Math.ceil(diff / (1000 * 60 * 60 * 24));

  return Math.max(nights, 1);
}

function getTripDayCount(departureDate?: string, returnDate?: string) {
  return getNightCount(departureDate, returnDate) + 1;
}
