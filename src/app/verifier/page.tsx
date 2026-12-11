import Link from "next/link";
import { confirmEmail } from "@/app/actions";
export const metadata = { title: "Confirmation email – KOUDEFORCE.CO" };
export default function Page({ searchParams }: { searchParams: { token?: string; erreur?: string } }) {
  const { token, erreur } = searchParams;
  if (!token || erreur) {
    return (
      <div className="mx-auto max-w-md px-4 py-10 text-center">
        <div className="mb-4 text-5xl">⚠️</div>
        <h1 className="text-2xl font-extrabold">Lien invalide ou expiré</h1>
        <p className="mt-3 text-gray-600">Connectez-vous pour demander un nouveau lien de confirmation.</p>
        <Link href="/connexion" className="btn mt-6">Aller à la connexion</Link>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-md px-4 py-10 text-center">
      <div className="mb-4 text-5xl">✅</div>
      <h1 className="text-2xl font-extrabold">Confirmer mon email</h1>
      <p className="mt-3 text-gray-600">Une dernière étape pour activer votre compte.</p>
      <form action={confirmEmail.bind(null, token)}><button className="btn mt-6 w-full">Confirmer et accéder à mon espace</button></form>
    </div>
  );
}
