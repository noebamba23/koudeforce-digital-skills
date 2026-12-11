import { ResendForm } from "@/components/Forms";
export const metadata = { title: "Vérifiez votre email – KOUDEFORCE.CO" };
export default function Page({ searchParams }: { searchParams: { email?: string } }) {
  const email = searchParams.email ?? "";
  return (
    <div className="mx-auto max-w-md px-4 py-10 text-center">
      <div className="mb-4 text-5xl">📧</div>
      <h1 className="text-2xl font-extrabold">Vérifiez votre boîte mail</h1>
      <p className="mt-3 text-gray-600">Nous avons envoyé un lien de confirmation à <strong>{email}</strong>. Cliquez dessus pour activer votre compte. Pensez à regarder dans les courriers indésirables.</p>
      {email && <div className="mt-6 text-left"><ResendForm email={email} /></div>}
    </div>
  );
}
