"use client";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { signup, login, resendVerification, type FormState } from "@/app/actions";

const init: FormState = {};
function Submit({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <button className="btn w-full" disabled={pending}>{pending ? "Veuillez patienter…" : children}</button>;
}
function Field({ label, name, type = "text", error, ...rest }: { label: string; name: string; type?: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <input name={name} type={type} className="input" aria-invalid={!!error} required {...rest} />
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}

export function ResendForm({ email }: { email: string }) {
  const [state, action] = useFormState(resendVerification, init);
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="email" value={email} />
      <button className="btn-outline w-full">Renvoyer le lien de confirmation</button>
      {state.info && <p className="text-sm text-brand-700">{state.info}</p>}
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}

export function SignupForm() {
  const [s, action] = useFormState(signup, init);
  const f = s.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-4">
      <Field label="Nom complet" name="full_name" autoComplete="name" error={f.full_name} />
      <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" error={f.email} />
      <Field label="Téléphone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+223 76 12 34 56" error={f.phone} />
      <Field label="Mot de passe" name="password" type="password" autoComplete="new-password" minLength={8} error={f.password} />
      {s.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{s.error}</p>}
      <Submit>Créer mon compte</Submit>
      <p className="text-center text-sm text-gray-600">Déjà inscrit ? <Link href="/connexion" className="font-semibold text-brand-700">Se connecter</Link></p>
    </form>
  );
}

export function LoginForm({ next }: { next?: string }) {
  const [s, action] = useFormState(login, init);
  return (
    <div className="space-y-4">
      <form action={action} className="space-y-4">
        <input type="hidden" name="next" value={next ?? ""} />
        <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" />
        <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" />
        {s.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{s.error}</p>}
        <Submit>Se connecter</Submit>
      </form>
      {s.unverifiedEmail && <ResendForm email={s.unverifiedEmail} />}
      <p className="text-center text-sm text-gray-600">Pas encore de compte ? <Link href="/inscription" className="font-semibold text-brand-700">S'inscrire</Link></p>
    </div>
  );
}
