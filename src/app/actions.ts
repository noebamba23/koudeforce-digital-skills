"use server";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { signupSchema } from "@/lib/validation";
import { createSession, destroySession, getUser } from "@/lib/session";
import { issueVerification, consumeVerification } from "@/lib/verification";

export type FormState = { error?: string; fieldErrors?: Record<string, string>; info?: string; unverifiedEmail?: string };

export async function signup(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = signupSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { fieldErrors };
  }
  const { full_name, email, phone, password } = parsed.data;
  const existing = await query("SELECT 1 FROM users WHERE email=$1 OR phone=$2", [email, phone]);
  if (existing.length) return { error: "Un compte existe déjà avec cet email ou ce numéro. Connectez-vous." };
  const hash = await bcrypt.hash(password, 12);
  const [user] = await query<{ id: string }>(
    "INSERT INTO users (email,phone,full_name,password_hash) VALUES ($1,$2,$3,$4) RETURNING id", [email, phone, full_name, hash]);
  try { await issueVerification(user.id, email, full_name); }
  catch (e) { console.error(e); return { error: "Compte créé, mais l'email n'a pas pu être envoyé. Réessayez depuis la page de connexion." }; }
  redirect(`/verifier-email?email=${encodeURIComponent(email)}`);
}

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const [u] = await query<{ id: string; password_hash: string; email_verified_at: string | null }>(
    "SELECT id,password_hash,email_verified_at FROM users WHERE email=$1", [email]);
  const ok = u ? await bcrypt.compare(password, u.password_hash) : await bcrypt.compare(password, "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv");
  if (!u || !ok) return { error: "Email ou mot de passe incorrect." };
  if (!u.email_verified_at) return { error: "Votre email n'est pas encore confirmé.", unverifiedEmail: email };
  await createSession(u.id);
  const next = String(fd.get("next") ?? "");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/tableau-de-bord");
}

export async function resendVerification(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const generic = { info: "Si un compte non confirmé existe pour cet email, un nouveau lien vient d'être envoyé." };
  const [u] = await query<{ id: string; full_name: string }>(
    "SELECT id,full_name FROM users WHERE email=$1 AND email_verified_at IS NULL", [email]);
  if (!u) return generic;
  const recent = await query("SELECT 1 FROM email_verifications WHERE user_id=$1 AND created_at > now() - interval '60 seconds'", [u.id]);
  if (recent.length) return { error: "Un email vient d'être envoyé. Patientez une minute avant de réessayer." };
  try { await issueVerification(u.id, email, u.full_name); } catch (e) { console.error(e); return { error: "Envoi impossible pour le moment." }; }
  return generic;
}

export async function logout() { destroySession(); redirect("/"); }

export async function enroll(trackId: number, slug: string) {
  const user = await getUser();
  if (!user) redirect(`/connexion?next=/parcours/${slug}`);
  await query("INSERT INTO enrollments (user_id,track_id) VALUES ($1,$2) ON CONFLICT DO NOTHING", [user.id, trackId]);
  revalidatePath("/tableau-de-bord"); revalidatePath(`/parcours/${slug}`);
  redirect(`/parcours/${slug}`);
}

export async function setLessonDone(lessonId: number, trackId: number, slug: string, position: number, done: boolean) {
  const user = await getUser();
  if (!user) redirect("/connexion");
  await query("INSERT INTO enrollments (user_id,track_id) VALUES ($1,$2) ON CONFLICT DO NOTHING", [user.id, trackId]);
  if (done) await query("INSERT INTO lesson_progress (user_id,lesson_id) VALUES ($1,$2) ON CONFLICT DO NOTHING", [user.id, lessonId]);
  else await query("DELETE FROM lesson_progress WHERE user_id=$1 AND lesson_id=$2", [user.id, lessonId]);
  revalidatePath("/tableau-de-bord"); revalidatePath(`/parcours/${slug}`);
  redirect(`/parcours/${slug}/lecon/${position}`);
}

export async function confirmEmail(token: string) {
  const userId = await consumeVerification(token);
  if (!userId) redirect("/verifier?erreur=1");
  await createSession(userId);
  redirect("/tableau-de-bord?bienvenue=1");
}
