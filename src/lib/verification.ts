import { createHash, randomBytes } from "node:crypto";
import { query } from "./db";
import { sendEmail, verificationEmail } from "./email";

const hash = (t: string) => createHash("sha256").update(t).digest("hex");

export async function issueVerification(userId: string, email: string, name: string) {
  const token = randomBytes(32).toString("base64url");
  await query("DELETE FROM email_verifications WHERE user_id=$1", [userId]);
  await query("INSERT INTO email_verifications (token_hash,user_id,expires_at) VALUES ($1,$2,now() + interval '24 hours')", [hash(token), userId]);
  const base = process.env.APP_URL ?? "http://localhost:3000";
  const link = `${base}/verifier?token=${token}`;
  const m = verificationEmail(name, link);
  await sendEmail(email, m.subject, m.html, m.text);
}

/** Retourne l'id utilisateur si le jeton est valide, et marque l'email comme vérifié. */
export async function consumeVerification(token: string): Promise<string | null> {
  const rows = await query<{ user_id: string }>(
    "DELETE FROM email_verifications WHERE token_hash=$1 AND expires_at>now() RETURNING user_id", [hash(token)]);
  if (!rows[0]) return null;
  await query("UPDATE users SET email_verified_at=now() WHERE id=$1 AND email_verified_at IS NULL", [rows[0].user_id]);
  return rows[0].user_id;
}
