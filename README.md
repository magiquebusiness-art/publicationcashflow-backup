# PublicationCashFlow — Backup Complet

## 📋 Description
PublicationCashFlow est un outil SaaS qui permet de créer des sites d'affiliation à partir d'une URL et de publier automatiquement du contenu sur Facebook. Propulsé par l'IA (Groq).

## 🔗 Sites
- **www.publicationcashflow.com** — Application principale
- **publication-web.com** — Site principal (Systeme.io)

## 🛠 Stack technique
- **Frontend**: HTML statique + CSS inline + Vanilla JavaScript
- **Backend**: Cloudflare Pages Functions (28 endpoints API)
- **Database**: Cloudflare KV (1 namespace: AFFILIATE_KV, AFFILIATE_SITES, KV)
- **AI**: Groq API (content generation)
- **Payment**: Stripe
- **Social**: Facebook Graph API (auto-publishing)
- **Email**: Resend
- **Cron Workers**: 5 cron jobs (affiliate-publisher, community-manager-ia, auto-cm, cron-worker, affiliate-cron)

## 📁 Structure
```
├── index.html              — Landing page / page de vente
├── login.html              — Connexion entrepreneur
├── home.html               — Dashboard hub
├── affiliation.html        — Générateur de pages d'affiliation
├── publication.html        — Publication auto Facebook
├── calendar.html           — Calendrier éditorial
├── affiliate.html          — Programme ambassadeur (3 niveaux)
├── admin.html              — Admin dashboard
├── admin-users.html        — Gestion utilisateurs
├── admin-affiliates.html   — Gestion affiliés
├── affiliation-premium.html— Version premium
├── communautymanager.html  — Gestion communauté
├── privacy.html            — Politique confidentialité
├── saas/                   — Portail SaaS (login, register, join, admin, success)
├── saas-noext/             — Même chose sans extensions .html
├── functions-source/       — CODE SOURCE DES FUNCTIONS (28 fichiers)
│   ├── api/admin/          — Admin APIs (users, affiliates, payments, domains, transactions)
│   ├── api/affiliate/      — Affiliate APIs (register, status, team, track, webhook)
│   ├── api/auth/           — Auth APIs (login, register)
│   ├── api/                — Other APIs (ai-suggest, preview, publication, CM management)
│   ├── auth/               — OAuth callbacks (Facebook)
│   ├── site/               — Dynamic site rendering
│   └── cron-workers/       — 5 cron workers (publisher, CM IA, auto-cm, etc.)
├── images/                 — Assets (logo, screenshots)
└── _headers_ext            — Cloudflare headers config
```

## 🔌 30+ API Endpoints
- Auth: /api/auth/login, /api/auth/register
- Admin: /api/admin/users, /api/admin/affiliates, /api/admin/payments, /api/admin/domains, /api/admin/transactions
- Affiliate: /api/affiliate/register, /api/affiliate/status, /api/affiliate/team, /api/affiliate/track
- AI: /api/ai-suggest, /api/test-generate
- Facebook: /api/affiliation-pages, /api/affiliation-select-page, /api/affiliation-fb-status
- CM: /api/cmstatus, /api/cm-available-pages, /api/cm-add-page, /api/cm-remove-page
- Preview: /api/preview, /api/affiliation-upload
- Webhooks: /api/webhook/purchase, /api/affiliate/webhook

## 🔑 Environment Variables
- FB_ACCESS_TOKEN — Token Facebook
- FB_APP_ID — ID app Facebook
- FB_APP_SECRET — Secret app Facebook
- GROQ_API_KEY — Clé API IA Groq
- RESEND_API_KEY — Clé API email Resend
- STRIPE_SECRET_KEY — Clé Stripe
- WEBHOOK_SECRET — Secret webhook

## 📅 Backup info
- Date: Avril 2026
- Source: Cloudflare Pages (account 07468e9...) + crawl site live
- Déploiement canonique: fbd6bf50 (38 fichiers statiques)
- Dernier déploiement: c2bed026 (814 fichiers — source complète)
- Functions backend: 28 fichiers récupérés
- Cron workers: 5 récupérés
