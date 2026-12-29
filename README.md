# Pico SI (`p·SI`)

Plateforme éducative marocaine **gratuite et sans publicité** dédiée aux **Sciences de l'Ingénieur (SI)** au lycée.

- **Site en ligne :** [pico-si.pico-si.workers.dev](https://pico-si.pico-si.workers.dev/)
- **Fondateur :** Anass Ouaddaf (2ème Bac STM)

---

## Fonctionnalités principales

- **Cours & Résumés :** Organisés par filières (`2STM`, `2STE`, `2SMB`, `1STM`, `1STE`, `TCT`) avec lecteur PDF/vidéo intégré, filtres par notions (`#tags`) et suivi de progression local (`localStorage`).
- **Examens Nationaux (BAC) :** Annales dédiées aux filières `STM`, `STE` et `SMB` (`Sujet`, `Doc Ressource`, `Doc Réponse`, `Corrigé`), recherchables par année ou système étudié.
- **Outils SI (Hors-ligne) :**
  - Calculatrice **Engrenages & Transmission** 
  - Calculatrice **RdM — Traction**
  - Convertisseur numérique (**Décimal / Binaire / Hexadécimal / Gray**)
  - **Formulaire express** accessible à tout moment
- **QCM Rapide :** Auto-évaluation avec correction instantanée.
- **`anas-bot` :** Assistant IA pédagogique strictement limité au programme marocain des Sciences de l'Ingénieur (notations officielles du Maroc, protection anti-hors-sujet et anti-jailbreak).
- **Trilingue & Accessible :** Français (par défaut), Arabe (RTL avec termes techniques préservés) et Anglais, avec mode clair/sombre.
- **Contribuer :** Formulaire sécurisé par Cloudflare Turnstile envoyant les propositions de cours ou corrigés directement vers GitHub Issues pour validation.

---
Contribuer
Les élèves et enseignants peuvent proposer des résumés, des corrigés ou signaler une erreur directement depuis l'onglet Contribuer du site (aucun compte GitHub requis), ou en ouvrant une Issue sur ce dépôt.

---
Contact
Email : anasouaddaf@gmail.com
Instagram : @pico.epico
Telegram : t.me/pico_epico

---
## Stack technique (100% gratuit & sans serveur lourd)

- **Framework :** [Astro](https://astro.build/) (Static-first + API routes)
- **Hébergement & IA :** [Cloudflare Workers](https://workers.cloudflare.com/) (Static Assets + Workers AI + Turnstile)
- **Gestion de contenu :** [Sveltia CMS](https://github.com/sveltia/sveltia-cms) (Git-based)

---

## Structure du projet

```text
├── public/
│   ├── styles.css          # Styles et thème clair/sombre
│   ├── i18n.js             # Traductions (FR / AR / EN) et QCM
│   ├── app.js              # Logique client, outils SI et chat anas-bot
│   └── admin/              # Configuration du CMS (accès restreint)
├── src/
│   ├── content.config.ts   # Schémas des cours et examens BAC
│   ├── content/
│   │   ├── lessons/        # Fichiers Markdown des cours
│   │   └── bacs/           # Fichiers Markdown des examens nationaux
│   └── pages/
│       ├── index.astro     # Page principale
│       └── api/
│           ├── bot.ts      # API anas-bot (Workers AI + garde-fous SI)
│           ├── contribute.ts # API formulaire -> GitHub Issues
│           └── config.ts   # Clé publique Turnstile
├── astro.config.mjs
└── wrangler.jsonc