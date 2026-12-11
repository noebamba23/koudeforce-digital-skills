import Link from "next/link";
import { listTracks } from "@/lib/catalog";
import { getUser } from "@/lib/session";
import TrackCard from "@/components/TrackCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getUser();
  const tracks = await listTracks(user?.id);
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:py-20">
          <p className="mb-3 inline-block rounded-full bg-sun-400/20 px-4 py-1 text-sm font-semibold text-amber-800">🇲🇱 Made in Mali · pour toute l'Afrique</p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">Maîtrisez les métiers du <span className="text-brand-600">numérique</span>,<br className="hidden sm:block" /> où que vous soyez.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">Des parcours de compétences clairs, adaptés à la réalité des jeunes africains : développement web, marketing digital, design, bureautique, entrepreneuriat et IA.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {user ? <Link href="/tableau-de-bord" className="btn">Continuer mon apprentissage</Link> : <Link href="/inscription" className="btn">Commencer gratuitement</Link>}
            <Link href="/parcours" className="btn-outline">Voir les parcours</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-extrabold">Choisissez votre parcours</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tracks.map((t) => <TrackCard key={t.id} t={t} />)}</div>
      </section>

      <section className="mx-auto max-w-5xl px-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {[["1", "Inscrivez-vous", "Avec votre email et votre numéro de téléphone."], ["2", "Choisissez vos compétences", "Inscrivez-vous aux parcours qui vous correspondent."], ["3", "Progressez à votre rythme", "Suivez votre avancée leçon après leçon sur votre téléphone."]].map(([n, t, d]) => (
            <div key={n} className="card text-center"><div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-brand-600 font-bold text-white">{n}</div><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-gray-600">{d}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
