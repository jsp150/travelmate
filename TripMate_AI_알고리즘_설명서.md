# TripMate AI 알고리즘 설명서

## 1. 개요

`TripMate AI`는 여행 준비를 돕는 웹 애플리케이션으로, 사용자가 여행 국가, 도시, 출발일, 귀국일, 예산, 인원 수, 여행 스타일을 입력하면 항공권, 호텔, 부가 서비스, 일정 추천, 준비 체크리스트를 한 번에 제안합니다.

이 프로젝트는 실제 AI API와 연동되어 있지는 않지만, 여행 준비 과정을 모의 데이터(mock data) 기반으로 재현하고 사용자 입력에 따라 동적으로 추천 항목을 선정하는 알고리즘 구조를 구현했습니다.

---

## 2. 전체 구조와 데이터 흐름

### 2.1 페이지 구성

- `src/app/page.tsx`
  - 메인 홈 페이지
  - 헤더(`Header`), 소개 섹션(`HeroSection`), 여행 입력 폼(`TripForm`) 포함

- `src/app/result/page.tsx`
  - 추천 결과 페이지
  - URL 쿼리로 전달된 여행 조건을 파싱
  - 추천 결과 조회
  - `BookingRecommendationFlow` 렌더링
  - 여행 준비 카드 리스트(`ResultCard`) 출력

### 2.2 데이터 소스

- `src/data/mockResults.ts`
  - 기본 여행 결과(`defaultTripResult`)
  - 국가별 특화 결과(`tripResultsByCountry`)
  - 도시별 상세 옵션(`citySpecificOptions`)

- `src/lib/trip.ts`
  - 입력값 처리 함수
  - 추천 결과 선택 로직
  - 예산 계산 로직
  - 날짜/기간 포맷 함수

- `src/types/trip.ts`
  - 도메인 타입 정의
  - 여행 스타일, 폼 값, 추천 결과 구조, 항공권/호텔/일정 타입 등

### 2.3 사용자 흐름

1. 사용자가 `TripForm`에서 여행 조건 입력
2. 제출 시 `/result` 페이지로 이동
3. `ResultPage`가 쿼리 파라미터를 `getTripResult`에 전달
4. 추천 결과 반환
5. `getDisplayBudget`으로 예산 표시
6. `BookingRecommendationFlow`에서 항공권/호텔/합계 플로우 구현
7. `Plus` 결제 후 상세 일정 활성화

---

## 3. 입력 처리 및 검증

### 3.1 TripForm 유효성 검사

`src/components/TripForm.tsx`는 다음 규칙으로 여행 입력을 검증합니다.

- 여행 국가(`country`) 선택
- 도시(`city`) 선택
- 출발일(`departureDate`) 입력
- 귀국일(`returnDate`) 입력
- 인원 수(`travelers`) 입력

예산(`budget`)은 선택 입력이며, 비워두면 자동 추천 예산을 사용합니다.

### 3.2 타입 기반 입력 관리

`TripForm`은 `useState`로 폼 상태를 관리하고, `updateValue` 및 `updateCountry` 함수를 통해 값을 갱신합니다. 

`country`가 변경될 경우 해당 국가의 도시 목록을 자동으로 조회하고 첫 번째 도시를 기본값으로 설정합니다.

### 3.3 제출 흐름

폼 제출 시 다음 과정을 거칩니다.

- `event.preventDefault()`로 기본 제출 차단
- `isValid` 검사 후 진행
- `URLSearchParams(values)`로 쿼리 문자열 생성
- `router.push(`/result?${params.toString()}`)`로 결과 페이지 이동

이 방식으로 입력값이 URL에 보존되어 페이지 새로고침 시에도 값이 유지됩니다.

---

## 4. 추천 결과 선택 알고리즘

### 4.1 getTripResult

`src/lib/trip.ts`의 `getTripResult(country, city)`는 추천 결과를 선택하는 핵심 함수입니다.

1. 입력된 `country`, `city` 값을 정규화
2. `tripResultsByCountry`에서 국가 기본 결과 조회
3. `citySpecificOptions`에서 도시별 상세 옵션 탐색
4. 도시별 데이터가 존재하면 해당 데이터를 반환
5. 존재하지 않으면 기본 국가 결과를 반환하고 목적지 라벨에 도시명을 포함

이 알고리즘은 국가별 공통 결과와 도시별 상세 결과를 계층적으로 선택하는 구조를 가집니다.

### 4.2 getDisplayBudget

`getDisplayBudget(budget, style, travelers)`는 예산 표시 로직입니다.

- 사용자가 예산을 입력하면 그대로 사용
- 예산 입력이 없으면 여행 스타일과 인원 수로 자동 추천 예산 생성
- 추천 예산은 다음과 같습니다.
  - `가성비`: 800,000원
  - `관광`: 1,200,000원
  - `맛집`: 1,300,000원
  - `쇼핑`: 1,500,000원
  - `휴양`: 1,600,000원
  - `럭셔리`: 2,800,000원

예산은 인원 수(`travelers`)와 곱하여 총 예상 비용을 계산합니다.

### 4.3 isTravelStyle

입력된 스타일 값이 유효한지 검사합니다.

- 유효한 값 목록: `가성비`, `관광`, `맛집`, `쇼핑`, `휴양`, `럭셔리`
- 잘못된 값이 들어오면 기본 값 `가성비`를 사용합니다.

---

## 5. 결과 페이지 렌더링

### 5.1 ResultPage 구성

`src/app/result/page.tsx`는 다음 항목을 표시합니다.

- 여행지 제목 및 개요
- 여행 기간
- 예산 및 인원 정보
- 평균 날씨 안내
- 추천 지역 리스트
- 예약 추천 플로우
- 여행 준비 카드 목록

### 5.2 기본 예외 처리

`country` 또는 `city`가 없을 경우 `EmptyState`를 렌더링하여 다시 입력하도록 유도합니다.

### 5.3 정보 표시

`InfoItem` 컴포넌트는 다음을 화면에 보여줍니다.

- 목적지 라벨
- 여행 기간
- 예산 라벨
- 여행 인원 수

이 정보는 `getTripResult` 및 `getDisplayBudget`의 계산 결과를 바탕으로 렌더링됩니다.

---

## 6. 예약 추천 플로우 알고리즘

### 6.1 단계별 상태 관리

`src/components/BookingRecommendationFlow.tsx`는 세 단계 상태 머신으로 동작합니다.

- `flight`: 항공권 선택
- `hotel`: 호텔 선택
- `summary`: 선택 결과 요약 및 Plus 일정 추천

각 단계는 버튼으로 이동하며, 이전 단계로 되돌아오는 로직도 포함합니다.

### 6.2 상태 변수

플로우에서 사용하는 상태는 다음과 같습니다.

- `selectedFlightId`: 선택된 항공권 ID
- `selectedHotelId`: 선택된 호텔 ID
- `hasPlus`: Plus 이용권 결제 여부
- `showItinerary`: 일정 추천 표시 여부
- `isPaymentOpen`: 결제 모달 열림 여부
- `paymentMessage`: 결제 상태 메시지

### 6.3 가격 계산

가격 계산은 `useMemo`로 수행됩니다.

- `flightTotal = selectedFlight.price * travelers`
- `hotelTotal = selectedHotel.pricePerNight * nights`
- `addOnTotal = sum(addOn.price * (addOn.perPerson ? travelers : 1))`
- `plusTotal = hasPlus ? plusPlanPrice : 0`
- `grandTotal = flightTotal + hotelTotal + addOnTotal + plusTotal`

이 계산은 관련 상태가 변경될 때마다 자동으로 갱신되어 UI에 반영됩니다.

### 6.4 항공권/호텔 카드 선택

- `FlightCard`와 `HotelCard`는 선택 여부에 따라 스타일을 달리합니다.
- 카드 클릭 시 `selectedFlightId`, `selectedHotelId`가 갱신됩니다.
- 가격은 선택된 항공권과 호텔의 값으로 실시간 합산됩니다.

---

## 7. 여행 기간 계산

### 7.1 getNightCount

- 출발일과 귀국일을 `Date` 객체로 변환
- 두 날짜 차이를 밀리초로 계산
- 하루 단위로 변환하여 `Math.ceil` 적용
- 최소값 1박 보장

이 함수는 숙박 일수(`night count`)를 계산합니다.

### 7.2 getTripDayCount

- `getNightCount(...) + 1`
- 여행 일수는 숙박 일수에 1을 더한 값으로 계산됩니다.

이 구조는 출발일과 귀국일을 포함하는 전체 여행 일수를 추정할 때 사용됩니다.

---

## 8. 일정 추천 생성 알고리즘

### 8.1 buildDetailedItinerary

`BookingRecommendationFlow` 내부의 `buildDetailedItinerary`는 `ItineraryDay[]` 데이터를 상세 일정으로 변환합니다.

입력값:
- `source`: 기본 일정 배열
- `tripDays`: 여행 일수
- `hotel`: 선택된 호텔 정보

출력값:
- `DetailedDay[]`: 각 일차의 상세 일정 정보

### 8.2 호텔 위치 기반 보정

호텔 지역을 `hotel.area`에서 가져와 일정에 반영합니다.

- `hotelArea = hotel?.area || "숙소 주변"`
- 일정의 이동 경로와 교통 수단 설명에 호텔 위치를 활용

### 8.3 일정 보완

`source`에 일정 데이터가 부족할 때도 `tripDays` 개수만큼 일차를 생성합니다.

- `source[index]`가 없으면 `createFallbackDay(index + 1)`로 기본 일정을 생성
- 기본 일정 예시
  - 첫날: `호텔 체크인`, `숙소 주변 식사`, `가벼운 산책`
  - 중간날: `대표 관광지`, `현지 맛집`, `쇼핑 거리`

이로써 3일 이상 또는 데이터 미완성일 때도 일정 페이지가 정상 표시됩니다.

### 8.4 일정 항목 정규화

`normalizeStops(items, dayIndex)`는 하루 최대 3개 스톱을 보장합니다.

- 기존 `items`에 기본값을 덧붙인 뒤 앞 3개를 선택
- 첫날과 그 이후의 기본 목록이 다르게 구성됩니다.

### 8.5 상세 스톱 설명 생성

각 일정 항목은 다음 함수를 통해 부가 설명을 얻습니다.

- `getActivityText(place, index, dayIndex)`
  - 첫날 첫 스톱이면 도착 및 체크인 설명
  - 마지막 장소면 이동 피로 최소화를 강조
  - 그 외는 관람/식사/휴식 균형 문장

- `getTimeSlot(index, dayIndex, totalDays)`
  - 첫날: `도착 후`, `오후`, `저녁`
  - 마지막날: `오전`, `점심`, `출발 전`
  - 중간날: `오전`, `점심-오후`, `저녁`

- `getTransportText(hotelArea, place, index)`
  - 첫 스톱: 숙소에서 출발하는 이동
  - 공항 포함 시 공항철도/리무진 버스
  - 그 외: 지하철 또는 버스 + 도보

- `getRouteText(hotelArea, place, index)`
  - 첫 스톱: 호텔 위치 기준 경로
  - 이후: 이전 장소 기준 경로

이 로직은 단순하지만 호텔 중심 동선을 반영한 계획을 제공합니다.

---

## 9. 추천 콘텐츠 생성 방식

### 9.1 국가/도시별 추천 구조

`src/data/mockResults.ts`는 다음 계층을 사용합니다.

- 기본 결과(`defaultTripResult`)
- 국가별 결과(`tripResultsByCountry`)
- 도시별 상세 결과(`citySpecificOptions`)

기본 결과는 공통 여행지 정보, 항공권/호텔 예시, 일정, 카드 목록 등을 포함합니다.

도시별 상세 결과는 특정 도시를 대상으로 하는 항공권/호텔/일정 데이터를 제공합니다.

### 9.2 추천 카드

`TripResult.cards`는 결과 페이지 아래에 표시되는 카드 목록입니다.

- 항공권 절약 전략
- 추천 숙소 지역
- 필요 서류
- 여행 준비 체크리스트
- 주의사항
- AI 총평

국가별로 일부 카드 항목을 맞춤 변경하여, 여행지 특화 안내를 제공합니다.

---

## 10. UI/UX와 알고리즘 연계

### 10.1 단계별 플로우

`BookingRecommendationFlow`는 단계별 과정을 통해 사용자를 안내합니다.

- 단계 표시(`StepPill`)로 현재 위치 표시
- 단계별로 항공권 → 호텔 → 합계 화면 전환
- 단계 이동 시 선택 항목을 자연스럽게 반영

이 방식은 단순한 상태 머신을 UI와 결합한 설계입니다.

### 10.2 결제 잠금/해제

`Plus` 이용권은 다음 흐름으로 동작합니다.

- `Plus 이용권 결제하기` 버튼 클릭
- `PaymentModal` 열림
- 결제 완료 시 `hasPlus = true`
- `일정 추천 해주기` 버튼 활성화

결제 이후에도 일정은 별도 버튼 클릭으로 표시하도록 두어, 동작 흐름을 명확하게 구분합니다.

---

## 11. 알고리즘 설계 철학

이 프로젝트는 다음 원칙을 따릅니다.

1. **입력 기반 추천**
   - 사용자 입력을 중심으로 결과를 선택
   - 예산 미입력 시 여행 스타일 기반 자동 추천

2. **계층적 데이터 선택**
   - 국가 단위 공통 결과
   - 도시 단위 상세 결과
   - 데이터가 없을 경우 글로벌 기본 결과 활용

3. **상태 중심 UI**
   - 예약 플로우를 명확한 단계로 분리
   - 결제/일정 표시 여부를 상태로 관리

4. **보완형 일정 생성**
   - 일정 데이터가 부족해도 기본 일정을 자동 생성
   - 호텔 위치를 기반으로 이동 경로를 구성

5. **모의 데이터 기반 확장성**
   - 실제 AI/서비스 연동 전에도 전체 흐름 검증 가능
   - 새로운 여행지 추가 시 데이터만 확장하면 기능 유지

---

## 12. 개선 및 확장 포인트

### 12.1 실제 AI 연동

- 실제 AI 모델을 활용한 일정 생성
- 항공권/호텔 가격 API 연동
- 사용자 맞춤형 추천 로직 강화

### 12.2 일정 생성 고도화

- 거리 및 이동 시간 기반 최적화
- 관광지 우선순위, 체력 분배, 이동 거리 최소화
- 교통편 상세 정보 및 위치 기반 추천

### 12.3 예산/일정 최적화

- 예산 대비 최적 조합 추천
- 일정 난이도 및 여유 시간 고려
- 사용자 선호(맛집, 쇼핑, 휴식) 별 맞춤 일정

---

## 13. 결론

`TripMate AI`는 모의 데이터를 기반으로 여행 추천과 준비 플로우를 구성한 MVP입니다. 

이 알고리즘 설명서는 현재 구현된 데이터 선택 방식, 예약 플로우, 일정 생성 로직, 상태 관리 구조를 중심으로 작성되었습니다. 

실제 AI 및 외부 데이터 연동을 추가하면 확장 가능한 여행 준비 플랫폼으로 발전할 수 있는 기반을 잘 갖추고 있습니다.
