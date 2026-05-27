import type { TripResult, TripResultCard } from "@/types/trip";

const commonCards: TripResultCard[] = [
  {
    id: "flight",
    title: "항공권 절약 전략",
    description: "출발일과 귀국일 주변 날짜까지 함께 비교하면 비용을 낮출 수 있습니다.",
    items: ["화요일, 수요일 출발 항공권 우선 비교", "수하물 포함 총액 기준 확인", "도착 시간이 너무 늦은 항공편은 교통비까지 고려"]
  },
  {
    id: "stay",
    title: "추천 숙소 지역",
    description: "이동 시간을 줄이는 지역을 선택하면 교통비와 체력 소모를 줄일 수 있습니다.",
    items: ["주요 역 또는 환승 거점 근처", "야간 이동이 안정적인 지역", "후기에서 청결과 소음 평가가 좋은 숙소"]
  },
  {
    id: "documents",
    title: "필요 서류",
    description: "출국 전 필수 서류와 예약 내역을 한곳에 정리하세요.",
    items: ["여권 유효기간 확인", "항공권 및 숙소 바우처 저장", "여행자보험 가입 증서 준비"]
  },
  {
    id: "checklist",
    title: "여행 준비 체크리스트",
    description: "출발 전 놓치기 쉬운 항목을 빠르게 점검할 수 있습니다.",
    items: ["해외 결제 가능한 카드 준비", "현지 교통 앱 설치", "충전기와 변환 어댑터 확인"]
  },
  {
    id: "caution",
    title: "주의사항",
    description: "현지 규정과 생활 습관 차이를 미리 확인하면 불필요한 지출을 줄일 수 있습니다.",
    items: ["관광지 주변 호객 행위 주의", "환전 수수료와 ATM 수수료 확인", "예약 취소 규정 확인"]
  },
  {
    id: "summary",
    title: "AI 총평",
    description: "예산과 여행 스타일을 기준으로 실용적인 준비 우선순위를 제안합니다.",
    items: ["항공권과 숙소를 먼저 확정", "필수 서류는 출발 2주 전까지 확인", "현지 이동 동선을 짧게 설계"]
  }
];

export const defaultTripResult: TripResult = {
  destinationLabel: "선택한 여행지",
  overview: "입력한 여행 조건을 기준으로 항공권, 호텔, 부가 서비스, 준비 정보를 mock 데이터로 추천합니다.",
  weather: "출발 전 7일 이내의 날씨 예보를 확인하고 얇은 겉옷을 준비하는 것을 권장합니다.",
  recommendedAreas: ["교통 접근성이 좋은 중심가", "주요 관광지와 가까운 역세권", "야간 이동이 편한 숙소 밀집 지역"],
  purchaseStrategy: "항공권 3개와 호텔 3개 중 원하는 조합을 선택하면 부가 서비스까지 포함한 예상 총액을 계산합니다.",
  flightOptions: [
    { id: "global-flight-1", airline: "Trip Air", route: "인천 왕복", time: "09:20 출발 · 직항", price: 428000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
    { id: "global-flight-2", airline: "Value Jet", route: "인천 왕복", time: "13:10 출발 · 1회 경유", price: 392000, link: "https://www.google.com/travel/flights", badge: "최저가" },
    { id: "global-flight-3", airline: "Comfort Air", route: "김포/인천 혼합", time: "20:40 출발 · 직항", price: 465000, link: "https://www.kayak.co.kr/flights" }
  ],
  hotelOptions: [
    { id: "global-hotel-1", name: "Central Stay Hotel", area: "중심가", pricePerNight: 128000, link: "https://www.booking.com/", badge: "균형형" },
    { id: "global-hotel-2", name: "Value City Inn", area: "역세권", pricePerNight: 98000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
    { id: "global-hotel-3", name: "Premium View Hotel", area: "관광지 인근", pricePerNight: 184000, link: "https://www.hotels.com/" }
  ],
  addOns: [
    { id: "insurance", title: "여행자보험", description: "의료비와 항공 지연 보장 중심", price: 18000, perPerson: true },
    { id: "transport", title: "공항 이동권", description: "공항-도심 이동 예상 비용", price: 22000, perPerson: true },
    { id: "sim", title: "eSIM 데이터", description: "5일 기준 데이터 패키지", price: 15000, perPerson: true }
  ],
  plusPlanPrice: 9900,
  itinerary: [
    { day: "1일차", title: "도착과 주변 적응", items: ["호텔 체크인", "숙소 주변 식사", "가벼운 야경 산책"] },
    { day: "2일차", title: "핵심 관광지 집중", items: ["대표 명소 방문", "현지 맛집 점심", "쇼핑 거리 탐방"] },
    { day: "3일차", title: "여유 일정과 귀국 준비", items: ["카페 또는 공원", "기념품 구매", "공항 이동"] }
  ],
  cards: commonCards
};

export const tripResultsByCountry: Record<string, TripResult> = {
  일본: {
    ...defaultTripResult,
    destinationLabel: "일본",
    overview: "일본 여행은 교통 동선, 숙소 위치, 입국 사전 등록을 미리 정리하면 비용과 시간을 크게 줄일 수 있습니다.",
    weather: "봄과 가을은 일교차가 있고, 여름은 습도가 높아 가벼운 옷과 휴대용 우산이 유용합니다.",
    recommendedAreas: ["도쿄 신주쿠", "오사카 난바", "후쿠오카 하카타"],
    flightOptions: [
      { id: "jp-flight-1", airline: "대한항공", route: "인천-도쿄 왕복", time: "09:10 출발 · 직항", price: 318000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "jp-flight-2", airline: "제주항공", route: "인천-도쿄 왕복", time: "15:30 출발 · 직항", price: 286000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "jp-flight-3", airline: "아시아나항공", route: "김포-하네다 왕복", time: "19:50 출발 · 직항", price: 354000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotelOptions: [
      { id: "jp-hotel-1", name: "신주쿠 그랜드 호텔", area: "신주쿠", pricePerNight: 132000, link: "https://www.booking.com/", badge: "추천" },
      { id: "jp-hotel-2", name: "우에노 밸류 인", area: "우에노", pricePerNight: 96000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
      { id: "jp-hotel-3", name: "긴자 프리미어 스테이", area: "긴자", pricePerNight: 198000, link: "https://www.hotels.com/" }
    ],
    addOns: [
      { id: "jp-insurance", title: "여행자보험", description: "의료비와 항공 지연 보장", price: 16000, perPerson: true },
      { id: "jp-transport", title: "공항철도 왕복권", description: "나리타/하네다 공항 이동 예상 비용", price: 28000, perPerson: true },
      { id: "jp-esim", title: "일본 eSIM", description: "5일 데이터 패키지", price: 14000, perPerson: true },
      { id: "jp-pass", title: "도심 교통 패스", description: "지하철 중심 이동권", price: 19000, perPerson: true }
    ],
    itinerary: [
      { day: "1일차", title: "도착 후 신주쿠 적응", items: ["호텔 체크인", "신주쿠 교엔 산책", "오모이데요코초 저녁"] },
      { day: "2일차", title: "시부야와 하라주쿠", items: ["시부야 스크램블", "하라주쿠 쇼핑", "오모테산도 카페"] },
      { day: "3일차", title: "아사쿠사와 귀국 준비", items: ["센소지 방문", "도쿄역 기념품", "공항 이동"] }
    ],
    cards: [
      { id: "documents", title: "필요 서류", description: "입국 절차를 줄이기 위해 출발 전 온라인 등록과 기본 서류를 확인하세요.", items: ["Visit Japan Web 등록 권장", "여권 유효기간 확인", "숙소 주소와 귀국 항공편 정보 저장"] },
      ...commonCards.filter((card) => card.id !== "documents")
    ]
  },
  프랑스: {
    ...defaultTripResult,
    destinationLabel: "프랑스",
    overview: "프랑스 여행은 숙소 위치와 미술관 예약, 도심 이동권을 미리 정하면 대기 시간과 지출을 줄일 수 있습니다.",
    weather: "파리는 봄과 가을에 일교차가 있고 겨울에는 비가 잦아 방수 겉옷이 유용합니다.",
    recommendedAreas: ["파리 오페라", "마레 지구", "생제르맹"],
    flightOptions: [
      { id: "fr-flight-1", airline: "대한항공", route: "인천-파리 왕복", time: "11:20 출발 · 직항", price: 1180000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "fr-flight-2", airline: "카타르항공", route: "인천-파리 왕복", time: "01:30 출발 · 1회 경유", price: 940000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "fr-flight-3", airline: "에어프랑스", route: "인천-파리 왕복", time: "23:50 출발 · 직항", price: 1260000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotelOptions: [
      { id: "fr-hotel-1", name: "Opera Central Hotel", area: "오페라", pricePerNight: 245000, link: "https://www.booking.com/", badge: "추천" },
      { id: "fr-hotel-2", name: "Marais Boutique Stay", area: "마레", pricePerNight: 218000, link: "https://www.agoda.com/ko-kr/", badge: "감성" },
      { id: "fr-hotel-3", name: "Left Bank Comfort", area: "생제르맹", pricePerNight: 198000, link: "https://www.hotels.com/", badge: "가성비" }
    ],
    addOns: [
      { id: "fr-insurance", title: "여행자보험", description: "장거리 여행 의료 보장", price: 28000, perPerson: true },
      { id: "fr-museum", title: "미술관 예약권", description: "루브르/오르세 사전 예약 예상", price: 45000, perPerson: true },
      { id: "fr-transport", title: "도심 교통권", description: "공항 이동과 메트로 이용", price: 52000, perPerson: true }
    ],
    itinerary: [
      { day: "1일차", title: "파리 도착과 센강", items: ["호텔 체크인", "센강 산책", "에펠탑 야경"] },
      { day: "2일차", title: "미술관과 카페", items: ["루브르 예약 입장", "마레 지구 점심", "오르세 또는 오랑주리"] },
      { day: "3일차", title: "몽마르트와 쇼핑", items: ["몽마르트 언덕", "오페라 쇼핑", "공항 이동 준비"] }
    ]
  },
  미국: {
    ...defaultTripResult,
    destinationLabel: "미국",
    overview: "미국 여행은 도시 간 이동, ESTA, 숙소 세금과 리조트피까지 총액 기준으로 보는 것이 중요합니다.",
    weather: "지역별 차이가 커서 도시 기준으로 확인해야 합니다. 서부는 일교차, 동부는 계절 변화가 큽니다.",
    recommendedAreas: ["뉴욕 미드타운", "LA 코리아타운", "샌프란시스코 유니언스퀘어"],
    flightOptions: [
      { id: "us-flight-1", airline: "대한항공", route: "인천-뉴욕 왕복", time: "10:00 출발 · 직항", price: 1420000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "us-flight-2", airline: "유나이티드항공", route: "인천-뉴욕 왕복", time: "16:40 출발 · 1회 경유", price: 1190000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "us-flight-3", airline: "아시아나항공", route: "인천-LA 왕복", time: "20:30 출발 · 직항", price: 1280000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotelOptions: [
      { id: "us-hotel-1", name: "Midtown Smart Hotel", area: "미드타운", pricePerNight: 286000, link: "https://www.booking.com/", badge: "추천" },
      { id: "us-hotel-2", name: "Metro Value Lodge", area: "대중교통 인근", pricePerNight: 214000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
      { id: "us-hotel-3", name: "Premium City View", area: "중심가", pricePerNight: 358000, link: "https://www.hotels.com/" }
    ],
    addOns: [
      { id: "us-esta", title: "ESTA 신청 비용", description: "미국 전자여행허가 예상 비용", price: 29000, perPerson: true },
      { id: "us-insurance", title: "여행자보험", description: "의료비 보장 강화형", price: 42000, perPerson: true },
      { id: "us-esim", title: "미국 eSIM", description: "7일 데이터 패키지", price: 26000, perPerson: true }
    ],
    itinerary: [
      { day: "1일차", title: "도착과 시차 적응", items: ["호텔 체크인", "근처 마트와 식사", "가벼운 야경 산책"] },
      { day: "2일차", title: "대표 명소 루트", items: ["도심 랜드마크", "현지 맛집", "전망대 또는 공연"] },
      { day: "3일차", title: "쇼핑과 귀국 준비", items: ["아울렛 또는 쇼핑 거리", "기념품 구매", "공항 이동"] }
    ]
  },
  태국: {
    ...defaultTripResult,
    destinationLabel: "태국",
    overview: "태국 여행은 우기와 건기, 도심 교통, 마사지와 투어 예약을 함께 고려하면 만족도가 높습니다.",
    weather: "방콕은 덥고 습한 날이 많아 통풍이 좋은 옷과 우산, 자외선 차단제가 유용합니다.",
    recommendedAreas: ["방콕 시암", "아속", "통로"],
    flightOptions: [
      { id: "th-flight-1", airline: "타이항공", route: "인천-방콕 왕복", time: "10:50 출발 · 직항", price: 468000, link: "https://www.skyscanner.co.kr/", badge: "추천" },
      { id: "th-flight-2", airline: "진에어", route: "인천-방콕 왕복", time: "18:20 출발 · 직항", price: 398000, link: "https://www.google.com/travel/flights", badge: "최저가" },
      { id: "th-flight-3", airline: "대한항공", route: "인천-방콕 왕복", time: "20:15 출발 · 직항", price: 526000, link: "https://www.kayak.co.kr/flights" }
    ],
    hotelOptions: [
      { id: "th-hotel-1", name: "Siam Urban Hotel", area: "시암", pricePerNight: 118000, link: "https://www.booking.com/", badge: "추천" },
      { id: "th-hotel-2", name: "Asok Value Stay", area: "아속", pricePerNight: 86000, link: "https://www.agoda.com/ko-kr/", badge: "가성비" },
      { id: "th-hotel-3", name: "Thonglor Boutique", area: "통로", pricePerNight: 154000, link: "https://www.hotels.com/" }
    ],
    addOns: [
      { id: "th-insurance", title: "여행자보험", description: "의료와 휴대품 보장", price: 17000, perPerson: true },
      { id: "th-transport", title: "공항 픽업", description: "공항-호텔 이동 예상", price: 32000 },
      { id: "th-esim", title: "태국 eSIM", description: "5일 데이터 패키지", price: 12000, perPerson: true }
    ],
    itinerary: [
      { day: "1일차", title: "방콕 도착과 시암", items: ["호텔 체크인", "시암 쇼핑몰", "루프탑 또는 야시장"] },
      { day: "2일차", title: "왕궁과 올드타운", items: ["왕궁", "왓포", "차오프라야 강변 저녁"] },
      { day: "3일차", title: "카페와 마사지", items: ["통로 카페", "마사지 예약", "공항 이동"] }
    ]
  }
};
