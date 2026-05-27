import { defaultTripResult, tripResultsByCountry } from "@/data/mockResults";
import type { FlightOption, HotelOption, ItineraryDay, TravelStyle, TripFormValues, TripResult } from "@/types/trip";

export const initialTripFormValues: TripFormValues = {
  country: "",
  city: "",
  departureDate: "",
  returnDate: "",
  budget: "",
  travelers: "1",
  style: "가성비"
};

const styleBudgetMap: Record<TravelStyle, number> = {
  가성비: 800000,
  관광: 1200000,
  맛집: 1300000,
  쇼핑: 1500000,
  휴양: 1600000,
  럭셔리: 2800000
};

const citySpecificOptions: Record<string, {
  recommendedAreas: string[];
  flights: FlightOption[];
  hotels: HotelOption[];
  itinerary: ItineraryDay[];
}> = {
  "일본-도쿄": {
    recommendedAreas: ["신주쿠", "우에노", "긴자"],
    flights: [
      { id: "jp-tyo-flight-1", airline: "대한항공", route: "인천-도쿄 왕복", time: "09:10 출발 · 직항", price: 318000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "jp-tyo-flight-2", airline: "제주항공", route: "인천-도쿄 왕복", time: "15:30 출발 · 직항", price: 286000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "jp-tyo-flight-3", airline: "아시아나항공", route: "김포-하네다 왕복", time: "19:50 출발 · 직항", price: 354000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotels: [
      { id: "jp-tyo-hotel-1", name: "신주쿠 그랜드 호텔", area: "신주쿠", pricePerNight: 132000, link: "https://www.booking.com/", badge: "추천" },
      { id: "jp-tyo-hotel-2", name: "우에노 밸류 인", area: "우에노", pricePerNight: 96000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
      { id: "jp-tyo-hotel-3", name: "긴자 프리미어 스테이", area: "긴자", pricePerNight: 198000, link: "https://www.hotels.com/" }
    ],
    itinerary: [
      { day: "1일차", title: "신주쿠 적응", items: ["호텔 체크인", "신주쿠 교엔 산책", "오모이데요코초 저녁"] },
      { day: "2일차", title: "시부야와 하라주쿠", items: ["시부야 스크램블", "하라주쿠 쇼핑", "오모테산도 카페"] },
      { day: "3일차", title: "아사쿠사와 귀국 준비", items: ["센소지 방문", "도쿄역 기념품", "공항 이동"] }
    ]
  },
  "일본-오사카": {
    recommendedAreas: ["난바", "우메다", "신오사카"],
    flights: [
      { id: "jp-osa-flight-1", airline: "대한항공", route: "인천-오사카 왕복", time: "08:55 출발 · 직항", price: 296000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "jp-osa-flight-2", airline: "티웨이항공", route: "인천-오사카 왕복", time: "13:20 출발 · 직항", price: 248000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "jp-osa-flight-3", airline: "아시아나항공", route: "김포-오사카 왕복", time: "18:35 출발 · 직항", price: 332000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotels: [
      { id: "jp-osa-hotel-1", name: "난바 센트럴 호텔", area: "난바", pricePerNight: 118000, link: "https://www.booking.com/", badge: "추천" },
      { id: "jp-osa-hotel-2", name: "우메다 밸류 스테이", area: "우메다", pricePerNight: 92000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
      { id: "jp-osa-hotel-3", name: "신오사카 비즈니스 호텔", area: "신오사카", pricePerNight: 106000, link: "https://www.hotels.com/" }
    ],
    itinerary: [
      { day: "1일차", title: "난바와 도톤보리", items: ["호텔 체크인", "도톤보리 산책", "타코야키 맛집"] },
      { day: "2일차", title: "오사카성 근교", items: ["오사카성", "우메다 전망대", "난바 쇼핑"] },
      { day: "3일차", title: "시장과 귀국", items: ["구로몬 시장", "기념품 구매", "간사이공항 이동"] }
    ]
  },
  "일본-후쿠오카": {
    recommendedAreas: ["하카타", "텐진", "나카스"],
    flights: [
      { id: "jp-fuk-flight-1", airline: "대한항공", route: "인천-후쿠오카 왕복", time: "08:40 출발 · 직항", price: 246000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "jp-fuk-flight-2", airline: "진에어", route: "인천-후쿠오카 왕복", time: "14:05 출발 · 직항", price: 218000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "jp-fuk-flight-3", airline: "에어부산", route: "부산-후쿠오카 왕복", time: "17:30 출발 · 직항", price: 198000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotels: [
      { id: "jp-fuk-hotel-1", name: "하카타 스테이션 호텔", area: "하카타", pricePerNight: 98000, link: "https://www.booking.com/", badge: "추천" },
      { id: "jp-fuk-hotel-2", name: "텐진 밸류 인", area: "텐진", pricePerNight: 82000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
      { id: "jp-fuk-hotel-3", name: "나카스 리버사이드 호텔", area: "나카스", pricePerNight: 126000, link: "https://www.hotels.com/" }
    ],
    itinerary: [
      { day: "1일차", title: "하카타 도착", items: ["호텔 체크인", "캐널시티 산책", "나카스 포장마차 거리"] },
      { day: "2일차", title: "텐진과 다자이후", items: ["다자이후 텐만구", "텐진 쇼핑", "모츠나베 저녁"] },
      { day: "3일차", title: "오호리 공원과 귀국", items: ["오호리 공원", "하카타역 기념품", "후쿠오카공항 이동"] }
    ]
  }
};

export function getTripResult(country?: string | null, city?: string | null): TripResult {
  const normalizedCountry = country?.trim();
  const normalizedCity = city?.trim();

  if (!normalizedCountry) {
    return defaultTripResult;
  }

  const baseResult = tripResultsByCountry[normalizedCountry] ?? {
    ...defaultTripResult,
    destinationLabel: normalizedCountry
  };

  const cityOptions = citySpecificOptions[`${normalizedCountry}-${normalizedCity}`];

  if (!cityOptions) {
    return {
      ...baseResult,
      destinationLabel: normalizedCity ? `${normalizedCountry} ${normalizedCity}` : baseResult.destinationLabel
    };
  }

  return {
    ...baseResult,
    destinationLabel: `${normalizedCountry} ${normalizedCity}`,
    recommendedAreas: cityOptions.recommendedAreas,
    flightOptions: cityOptions.flights,
    hotelOptions: cityOptions.hotels,
    itinerary: cityOptions.itinerary
  };
}

export function isTravelStyle(value?: string | null): value is TravelStyle {
  return ["가성비", "관광", "맛집", "쇼핑", "휴양", "럭셔리"].includes(value || "");
}

export function getEstimatedBudget(style?: string | null, travelers?: string | null) {
  const safeStyle = isTravelStyle(style) ? style : "가성비";
  const travelerCount = Math.max(Number(travelers || 1), 1);

  return styleBudgetMap[safeStyle] * travelerCount;
}

export function getDisplayBudget(budget?: string | null, style?: string | null, travelers?: string | null) {
  const numericBudget = Number(budget || 0);

  if (numericBudget > 0) {
    return {
      amount: numericBudget,
      label: `입력 예산 ${numericBudget.toLocaleString("ko-KR")}원`
    };
  }

  const estimatedBudget = getEstimatedBudget(style, travelers);

  return {
    amount: estimatedBudget,
    label: `AI 추천 예산 ${estimatedBudget.toLocaleString("ko-KR")}원`
  };
}

export function formatTripPeriod(departureDate?: string, returnDate?: string) {
  if (!departureDate && !returnDate) {
    return "여행 기간 미정";
  }

  return `${formatKoreanDate(departureDate) || "출발일 미정"} - ${formatKoreanDate(returnDate) || "귀국일 미정"}`;
}

function formatKoreanDate(value?: string) {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-");

  if (!year || !month || !day) {
    return value;
  }

  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}
