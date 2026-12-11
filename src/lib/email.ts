export async function sendEmail(to: string, subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // Sans clé, on n'envoie rien. Le mode « log » doit être demandé explicitement (tests locaux uniquement).
    if (process.env.EMAIL_LOG_ONLY !== "true") throw new Error("RESEND_API_KEY manquant : impossible d'envoyer l'email");
    console.log(`\n[EMAIL DEV] À: ${to}\nSujet: ${subject}\n${text}\n`);
    return { dev: true };
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to, subject, html, text }),
  });
  if (!res.ok) throw new Error(`Envoi email échoué (${res.status})`);
  return { dev: false };
}

export function verificationEmail(name: string, link: string) {
  const subject = "Confirmez votre adresse email – KOUDEFORCE.CO";
  const text = `Bonjour ${name},\n\nBienvenue sur KOUDEFORCE.CO. Confirmez votre email : ${link}\n\nCe lien est valable 24 heures.`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto"><h2 style="color:#0e8a43">KOUDEFORCE.CO</h2><p>Bonjour ${name.replace(/[<>&]/g, "")},</p><p>Bienvenue ! Confirmez votre adresse email pour accéder à vos parcours.</p><p><a href="${link}" style="background:#0e8a43;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;display:inline-block">Confirmer mon email</a></p><p style="color:#666;font-size:13px">Lien valable 24 heures. Si vous n'êtes pas à l'origine de cette inscription, ignorez ce message.</p></div>`;
  return { subject, html, text };
}
