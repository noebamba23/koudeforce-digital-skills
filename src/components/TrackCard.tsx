import Link from "next/link";
import type { TrackRow } from "@/lib/catalog";

export function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-gray-600">{done}/{total} leçons · {pct}%</p>
    </div>
  );
}

export default function TrackCard({ t, showProgress }: { t: TrackRow; showProgress?: boolean }) {
  return (
    <Link href={`/parcours/${t.slug}`} className="card flex flex-col gap-3 transition hover:border-brand-500 hover:shadow-md">
      <div className="flex items-start justify-between">
        <span className="text-4xl" aria-hidden>{t.emoji}</span>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{t.category}</span>
      </div>
      <h3 className="text-lg font-bold">{t.title}</h3>
      <p className="flex-1 text-sm text-gray-600">{t.summary}</p>
      {showProgress && t.enrolled ? <ProgressBar done={t.done_count} total={t.lesson_count} /> : (
        <p className="text-xs text-gray-500">{t.level} · {t.lesson_count} leçons · ~{t.total_min} min</p>
      )}
    </Link>
  );
}
