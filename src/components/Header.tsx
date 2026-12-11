import Link from "next/link";
import { getUser } from "@/lib/session";
import { logout } from "@/app/actions";

export default async function Header() {
  const user = await getUser();
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-brand-700">
          <span className="hidden h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white min-[430px]:grid">K</span>
          <span className="leading-tight"><span className="block text-base font-extrabold tracking-tight">KOUDEFORCE<span className="text-sun-500">.CO</span></span><span className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500">DIGITAL Skill&apos;s</span></span>
        </Link>
        <nav className="flex items-center gap-0.5 whitespace-nowrap text-sm font-medium">
          <Link href="/parcours" className="hidden px-2 py-2 hover:text-brand-700 sm:inline-block">Parcours</Link>
          {user ? (
            <>
              <Link href="/tableau-de-bord" className="px-2 py-2 hover:text-brand-700">Mon espace</Link>
              <form action={logout}><button className="px-2 py-2 text-gray-500 hover:text-red-600">Quitter</button></form>
            </>
          ) : (
            <>
              <Link href="/connexion" className="px-2 py-2 hover:text-brand-700">Connexion</Link>
              <Link href="/inscription" className="btn !px-4 !py-2">S'inscrire</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
