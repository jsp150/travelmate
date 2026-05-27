import { AlertTriangle, BadgeCheck, BedDouble, ClipboardList, FileText, PlaneTakeoff } from "lucide-react";
import type { IconMap, TripResultCard } from "@/types/trip";

const iconMap: IconMap = {
  flight: PlaneTakeoff,
  stay: BedDouble,
  documents: FileText,
  checklist: ClipboardList,
  caution: AlertTriangle,
  summary: BadgeCheck
};

export function ResultCard({ card }: { card: TripResultCard }) {
  const Icon = iconMap[card.id];

  return (
    <article className="rounded-[1.75rem] border border-line bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-brand">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-ink">{card.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{card.description}</p>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {card.items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-gray-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
