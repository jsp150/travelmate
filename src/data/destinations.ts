export type SupportedDestination = {
  country: string;
  cities: string[];
};

export const supportedDestinations: SupportedDestination[] = [
  {
    country: "일본",
    cities: ["도쿄", "오사카", "후쿠오카"]
  },
  {
    country: "프랑스",
    cities: ["파리", "니스", "리옹"]
  },
  {
    country: "미국",
    cities: ["뉴욕", "로스앤젤레스", "샌프란시스코"]
  },
  {
    country: "태국",
    cities: ["방콕", "푸켓", "치앙마이"]
  }
];

export function getCitiesByCountry(country: string) {
  return supportedDestinations.find((destination) => destination.country === country)?.cities || [];
}
