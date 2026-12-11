import { SignupForm } from "@/components/Forms";
export const metadata = { title: "Inscription – KOUDEFORCE.CO" };
export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-extrabold">Créez votre compte</h1>
      <p className="mb-6 mt-1 text-gray-600">Gratuit. Un lien de confirmation sera envoyé à votre email.</p>
      <div className="card"><SignupForm /></div>
    </div>
  );
}
