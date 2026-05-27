import type { LucideIcon } from "lucide-react";

export type TravelStyle =
  | "가성비"
  | "관광"
  | "맛집"
  | "쇼핑"
  | "휴양"
  | "럭셔리";

export type TripFormValues = {
  country: string;
  city: string;
  departureDate: string;
  returnDate: string;
  budget: string;
  travelers: string;
  style: TravelStyle;
};

export type ResultCategory =
  | "flight"
  | "stay"
  | "documents"
  | "checklist"
  | "caution"
  | "summary";

export type TripResultCard = {
  id: ResultCategory;
  title: string;
  description: string;
  items: string[];
};

export type FlightOption = {
  id: string;
  airline: string;
  route: string;
  time: string;
  price: number;
  link: string;
  badge?: string;
};

export type HotelOption = {
  id: string;
  name: string;
  area: string;
  pricePerNight: number;
  link: string;
  badge?: string;
};

export type AddOnOption = {
  id: string;
  title: string;
  description: string;
  price: number;
  perPerson?: boolean;
};

export type ItineraryDay = {
  day: string;
  title: string;
  items: string[];
};

export type TripResult = {
  destinationLabel: string;
  overview: string;
  weather: string;
  recommendedAreas: string[];
  purchaseStrategy: string;
  flightOptions: FlightOption[];
  hotelOptions: HotelOption[];
  addOns: AddOnOption[];
  plusPlanPrice: number;
  itinerary: ItineraryDay[];
  cards: TripResultCard[];
};

export type IconMap = Record<ResultCategory, LucideIcon>;
