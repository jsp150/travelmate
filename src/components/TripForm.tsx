"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { getCitiesByCountry, supportedDestinations } from "@/data/destinations";
import { travelStyles } from "@/data/travelStyles";
import { initialTripFormValues } from "@/lib/trip";
import type { TripFormValues } from "@/types/trip";

export function TripForm() {
  const router = useRouter();
  const [values, setValues] = useState<TripFormValues>(initialTripFormValues);
  const [isLoading, setIsLoading] = useState(false);
  const cityOptions = getCitiesByCountry(values.country);

  const isValid = useMemo(
    () =>
      values.country.trim() &&
      values.city.trim() &&
      values.departureDate &&
      values.returnDate &&
      values.travelers,
    [values]
  );

  function updateValue(name: keyof TripFormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function updateCountry(country: string) {
    const firstCity = getCitiesByCountry(country)[0] || "";
    setValues((current) => ({ ...current, country, city: firstCity }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    setIsLoading(true);
    const params = new URLSearchParams(values);

    window.setTimeout(() => {
      router.push(`/result?${params.toString()}`);
    }, 650);
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] border border-line bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-ink">여행 정보 입력</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            현재는 추천 가능한 국가와 도시만 선택할 수 있습니다. 예산은 비워두면 여행 스타일과 인원 수 기준으로 자동 추천합니다.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Select
            label="여행 국가"
            value={values.country}
            placeholder="국가 선택"
            options={supportedDestinations.map((destination) => destination.country)}
            onChange={updateCountry}
          />
          <Select
            label="도시"
            value={values.city}
            placeholder={values.country ? "도시 선택" : "국가를 먼저 선택"}
            options={cityOptions}
            disabled={!values.country}
            onChange={(value) => updateValue("city", value)}
          />
          <Input label="출발일" type="date" value={values.departureDate} onChange={(value) => updateValue("departureDate", value)} />
          <Input label="귀국일" type="date" value={values.returnDate} onChange={(value) => updateValue("returnDate", value)} />
          <Input label="예산 선택 입력" type="number" value={values.budget} placeholder="비워두면 자동 추천" onChange={(value) => updateValue("budget", value)} />
          <Input label="인원 수" type="number" min="1" value={values.travelers} onChange={(value) => updateValue("travelers", value)} />
        </div>

        <div className="mt-5">
          <label className="text-sm font-semibold text-ink">여행 스타일</label>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {travelStyles.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => updateValue("style", style)}
                className={`h-11 rounded-2xl border px-4 text-sm font-semibold transition duration-200 ${
                  values.style === style
                    ? "border-brand bg-brand text-white shadow-soft"
                    : "border-line bg-white text-ink hover:border-brand hover:text-brand"
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!isValid || isLoading}
          className="mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-4 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:translate-y-0"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              AI가 여행 계획을 정리 중
            </>
          ) : (
            <>
              AI 여행 계획 생성하기
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </section>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  min?: string;
};

function Input({ label, value, onChange, type = "text", placeholder, min }: InputProps) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input
        className="mt-2 h-12 w-full rounded-2xl border border-line bg-white px-4 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100"
        type={type}
        lang="ko-KR"
        min={min}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Select({
  label,
  value,
  options,
  placeholder,
  disabled,
  onChange
}: {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <select
        className="mt-2 h-12 w-full rounded-2xl border border-line bg-white px-4 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-100 disabled:bg-gray-100 disabled:text-muted"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
