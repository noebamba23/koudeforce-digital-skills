import { listTracks } from "@/lib/catalog";
import { getUser } from "@/lib/session";
import TrackCard from "@/components/TrackCard";

export const dynamic = "force-dynamic";
export const metadata = { title: "Parcours – KOUDEFORCE.CO" };

export default async function Page({ searchParams }: { searchParams: { categorie?: string } }) {
  const user = await getUser();
  const all = await listTracks(user?.id);
  const cats = Array.from(new Set(all.map((t) => t.category)));
  const tracks = searchParams.categorie ? all.filter((t) => t.category === searchParams.categorie) : all;
  const chip = (active: boolean) => `rounded-full border px-4 py-2 text-sm font-medium ${active ? "border-brand-600 bg-brand-600 text-white" : "border-gray-300 hover:border-brand-500"}`;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Catalogue des parcours</h1>
      <p className="mt-1 text-gray-600">Des compétences concrètes pour travailler, entreprendre et évoluer.</p>
      <div className="my-6 flex flex-wrap gap-2">
        <a href="/parcours" className={chip(!searchParams.categorie)}>Tous</a>
        {cats.map((c) => <a key={c} href={`/parcours?categorie=${encodeURIComponent(c)}`} className={chip(searchParams.categorie === c)}>{c}</a>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tracks.map((t) => <TrackCard key={t.id} t={t} showProgress />)}</div>
    </div>
  );
}
