import { LoginForm } from "@/components/Forms";
export const metadata = { title: "Connexion – KOUDEFORCE.CO" };
export default function Page({ searchParams }: { searchParams: { next?: string } }) {
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-2xl font-extrabold">Connexion</h1>
      <div className="card"><LoginForm next={searchParams.next} /></div>
    </div>
  );
}
