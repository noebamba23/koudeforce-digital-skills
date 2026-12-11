import Link from "next/link";
import { redirect } from "next/navigation";
import { listTracks } from "@/lib/catalog";
import { getUser } from "@/lib/session";
import TrackCard, { ProgressBar } from "@/components/TrackCard";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mon espace – KOUDEFORCE.CO" };

export default async function Page({ searchParams }: { searchParams: { bienvenue?: string } }) {
  const user = await getUser();
  if (!user) redirect("/connexion?next=/tableau-de-bord");
  const all = await listTracks(user.id);
  const mine = all.filter((t) => t.enrolled);
  const others = all.filter((t) => !t.enrolled);
  const done = mine.reduce((a, t) => a + t.done_count, 0);
  const total = mine.reduce((a, t) => a + t.lesson_count, 0);
  const finished = mine.filter((t) => t.lesson_count > 0 && t.done_count === t.lesson_count).length;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {searchParams.bienvenue && <p className="mb-4 rounded-xl bg-brand-50 p-4 font-medium text-brand-700">🎉 Email confirmé ! Bienvenue sur KOUDEFORCE.CO.</p>}
      <h1 className="text-2xl font-extrabold sm:text-3xl">Bonjour {user.full_name.split(" ")[0]} 👋</h1>
      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        {[[mine.length, "Parcours suivis"], [done, "Leçons terminées"], [finished, "Parcours terminés"]].map(([n, l]) => (
          <div key={String(l)} className="card !p-4"><div className="text-2xl font-extrabold text-brand-600">{n}</div><div className="text-xs text-gray-600">{l}</div></div>
        ))}
      </div>
      <h2 className="mb-3 mt-10 text-xl font-bold">Mes parcours</h2>
      {mine.length === 0 ? (
        <div className="card text-center"><p className="text-gray-600">Vous n'avez pas encore choisi de compétences.</p><Link href="/parcours" className="btn mt-4">Explorer le catalogue</Link></div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {mine.map((t) => (
            <Link key={t.id} href={`/parcours/${t.slug}`} className="card space-y-3 hover:border-brand-500">
              <div className="flex items-center gap-3"><span className="text-3xl">{t.emoji}</span><h3 className="font-bold">{t.title}</h3></div>
              <ProgressBar done={t.done_count} total={t.lesson_count} />
            </Link>
          ))}
        </div>
      )}
      {others.length > 0 && (<><h2 className="mb-3 mt-10 text-xl font-bold">À découvrir</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{others.map((t) => <TrackCard key={t.id} t={t} />)}</div></>)}
    </div>
  );
}
