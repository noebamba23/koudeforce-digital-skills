import { z } from "zod";

/** Normalise un numéro : « 76 12 34 56 » → +22376123456 (Mali par défaut). */
export function normalizePhone(raw: string): string | null {
  let p = raw.replace(/[\s.\-()]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  if (!p.startsWith("+")) p = /^\d{8}$/.test(p) ? "+223" + p : "+" + p;
  return /^\+[1-9]\d{7,14}$/.test(p) ? p : null;
}

export const signupSchema = z.object({
  full_name: z.string().trim().min(2, "Entrez votre nom complet").max(100),
  email: z.string().trim().toLowerCase().email("Email invalide").max(200),
  phone: z.string().transform((v, ctx) => {
    const n = normalizePhone(v);
    if (!n) { ctx.addIssue({ code: "custom", message: "Numéro de téléphone invalide (ex : +223 76 12 34 56)" }); return z.NEVER; }
    return n;
  }),
  password: z.string().min(8, "8 caractères minimum").max(100),
});
