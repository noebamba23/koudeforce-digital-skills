import Link from "next/link";
import { notFound } from "next/navigation";
import { listTracks, listLessons } from "@/lib/catalog";
import { getUser } from "@/lib/session";
import { enroll } from "@/app/actions";
import { ProgressBar } from "@/components/TrackCard";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: { slug: string } }) {
  const user = await getUser();
  const [t] = await listTracks(user?.id, params.slug);
  if (!t) notFound();
  const lessons = await listLessons(t.id, user?.id);
  const next = lessons.find((l) => !l.done) ?? lessons[0];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/parcours" className="text-sm text-brand-700">← Tous les parcours</Link>
      <div className="mt-4 flex items-center gap-3"><span className="text-5xl">{t.emoji}</span><div><p className="text-sm font-semibold text-brand-700">{t.category} · {t.level}</p><h1 className="text-2xl font-extrabold sm:text-3xl">{t.title}</h1></div></div>
      <p className="mt-4 text-gray-700">{t.description}</p>
      <p className="mt-2 text-sm text-gray-500">{t.lesson_count} leçons · environ {t.total_min} minutes</p>
      <div className="my-6">
        {t.enrolled ? (
          <div className="space-y-4"><ProgressBar done={t.done_count} total={t.lesson_count} />
            <Link href={`/parcours/${t.slug}/lecon/${next.position}`} className="btn w-full sm:w-auto">{t.done_count ? "Continuer" : "Commencer"}</Link></div>
        ) : (
          <form action={enroll.bind(null, t.id, t.slug)}><button className="btn w-full sm:w-auto">S'inscrire à ce parcours</button></form>
        )}
      </div>
      <h2 className="mb-3 text-xl font-bold">Programme</h2>
      <ol className="space-y-2">
        {lessons.map((l) => (
          <li key={l.id}>
            <Link href={`/parcours/${t.slug}/lecon/${l.position}`} className="card flex items-center gap-3 !p-4 hover:border-brand-500">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${l.done ? "bg-brand-600 text-white" : "bg-gray-100"}`}>{l.done ? "✓" : l.position}</span>
              <span className="flex-1"><span className="block font-semibold">{l.title}</span><span className="block text-sm text-gray-600">{l.summary}</span></span>
              <span className="text-xs text-gray-500">{l.duration_min} min</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
