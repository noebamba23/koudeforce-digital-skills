# KOUDEFORCE.CO — DIGITAL Skill's

Plateforme de formation aux compétences numériques pour les jeunes du Mali et d'Afrique (MVP).

## Fonctionnalités du MVP
- Catalogue de 6 parcours (développement web, marketing digital, design, bureautique, entrepreneuriat digital, IA) — 31 leçons
- Inscription par email + téléphone (normalisé, Mali +223 par défaut), vérification de l'email par lien à usage unique (24 h)
- Connexion bloquée tant que l'email n'est pas confirmé ; session par cookie httpOnly (JWT, 30 jours)
- Inscription aux parcours, lecture des leçons, suivi de progression, tableau de bord étudiant
- Interface mobile-first

## Stack
Next.js 14 (App Router, Server Actions) · TypeScript · Tailwind · Neon Postgres · Resend (emails)

## Démarrer en local
```bash
npm install
cp .env.example .env.local     # renseigner DATABASE_URL, AUTH_SECRET, RESEND_API_KEY
npm run db:migrate && npm run db:seed
npm run dev
```
Tests locaux sans clé d'email : `EMAIL_LOG_ONLY=true` affiche le lien de vérification dans la console du serveur.

## Mise en ligne (Vercel)
Variables d'environnement à définir : `DATABASE_URL` (Neon, pooled), `AUTH_SECRET` (`openssl rand -base64 32`),
`APP_URL` (URL publique, sans slash final), `RESEND_API_KEY`, `EMAIL_FROM` (domaine vérifié chez Resend).
Ne JAMAIS définir `EMAIL_LOG_ONLY=true` en production.

## Base de données
Projet Neon `koudeforce-digital-skills` (eu-central-1). Schéma : `scripts/schema.sql`, catalogue : `scripts/catalog.mjs`.
Le contenu des leçons se modifie dans `catalog.mjs` puis `npm run db:seed`.

## Limites connues (à traiter après le MVP)
- Pas de limitation de débit (rate limiting) sur connexion/inscription
- Pas de réinitialisation de mot de passe
- Le téléphone est collecté mais pas vérifié par SMS
- Leçons en texte uniquement (vidéos, quiz et certificats à venir)
