import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { listTracks, listLessons } from "@/lib/catalog";
import { getUser } from "@/lib/session";
import { setLessonDone } from "@/app/actions";

export const dynamic = "force-dynamic";

function Content({ text }: { text: string }) {
  return (
    <div className="space-y-4 leading-relaxed">
      {text.split(/\n\n+/).map((block, i) => {
        const lines = block.split("\n");
        if (lines.every((l) => l.startsWith("- "))) return <ul key={i} className="list-disc space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>;
        return <p key={i} className={block.startsWith("Exercice") || block.startsWith("Projet") ? "rounded-xl bg-sun-400/15 p-4 font-medium" : ""}>{block}</p>;
      })}
    </div>
  );
}

export default async function Page({ params }: { params: { slug: string; position: string } }) {
  const user = await getUser();
  if (!user) redirect(`/connexion?next=/parcours/${params.slug}/lecon/${params.position}`);
  const [t] = await listTracks(user.id, params.slug);
  if (!t) notFound();
  const lessons = await listLessons(t.id, user.id);
  const pos = Number(params.position);
  const lesson = lessons.find((l) => l.position === pos);
  if (!lesson) notFound();
  const prev = lessons.find((l) => l.position === pos - 1);
  const next = lessons.find((l) => l.position === pos + 1);
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Link href={`/parcours/${t.slug}`} className="text-sm text-brand-700">← {t.title}</Link>
      <p className="mt-4 text-sm text-gray-500">Leçon {pos} sur {lessons.length} · {lesson.duration_min} min</p>
      <h1 className="mb-6 mt-1 text-2xl font-extrabold">{lesson.title}</h1>
      <Content text={lesson.content} />
      <form action={setLessonDone.bind(null, lesson.id, t.id, t.slug, pos, !lesson.done)} className="mt-8">
        <button className={lesson.done ? "btn-outline w-full" : "btn w-full"}>{lesson.done ? "✓ Terminée — annuler" : "Marquer comme terminée"}</button>
      </form>
      <div className="mt-6 flex justify-between gap-3 text-sm font-semibold text-brand-700">
        {prev ? <Link href={`/parcours/${t.slug}/lecon/${prev.position}`}>← Précédente</Link> : <span />}
        {next ? <Link href={`/parcours/${t.slug}/lecon/${next.position}`}>Suivante →</Link> : <Link href="/tableau-de-bord">Mon espace →</Link>}
      </div>
    </div>
  );
}
