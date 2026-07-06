# Brancher Cadence à Supabase (synchro multi-appareils)

Cadence stocke tes données dans **ton propre projet Supabase** (base PostgreSQL +
comptes), ce qui te donne la **synchronisation entre appareils** (téléphone ↔ PC).
Compte gratuit largement suffisant. ~5 minutes.

> **Plus de projet gratuit disponible ?** Le quota gratuit de Supabase est de
> **2 projets par _organisation_**. Deux solutions :
> 1. Crée une **nouvelle organisation** (gratuite) dans Supabase : tu récupères
>    2 nouveaux emplacements de projet, sans rien payer.
>    (Dashboard → sélecteur d'organisation en haut à gauche → « New organization ».)
> 2. Ou **supprime / mets en pause** un ancien projet que tu n'utilises plus
>    (Project Settings → General → Pause/Delete) pour libérer un emplacement.
>
> Aucun changement de code : dès que le `.env` pointe vers un projet, l'app passe
> en mode synchronisé.

## 1. Créer le projet

1. Va sur [supabase.com](https://supabase.com) → **New project**.
2. Choisis un nom, un mot de passe de base, une région proche.
3. Attends que le projet finisse de se provisionner (~1 min).

## 2. Créer les tables

1. Dans le projet : menu **SQL Editor** → **New query**.
2. Ouvre le fichier [`supabase/schema.sql`](./supabase/schema.sql) de ce dépôt,
   copie tout son contenu, colle-le dans l'éditeur.
3. Clique **Run**. Tu dois voir « Success ». (Le script est réexécutable sans
   risque : il crée les tables, la sécurité par utilisateur (RLS) et la fonction
   de démarrage `seed_demo_data`.)

## 3. Récupérer les clés

1. Menu **Project Settings** (roue crantée) → **API**.
2. Copie **Project URL** et la clé **anon public**.
3. À la racine du dépôt, copie `.env.example` en `.env` et renseigne :

   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

   > La clé `anon` est publique par nature : elle n'ouvre l'accès qu'aux données
   > de l'utilisateur connecté grâce aux règles RLS. Ne mets **jamais** la clé
   > `service_role` dans le front.

## 4. (Recommandé) Activer les comptes e-mail

- Menu **Authentication** → **Providers** → **Email** : activé par défaut.
- Pour tester vite sans boîte mail : **Authentication → Providers → Email** puis
  désactive « Confirm email ». Sinon, confirme via le lien reçu par mail avant de
  te connecter.

## 5. Lancer

```bash
npm install
npm run dev
```

Crée ton compte sur l'écran de connexion, puis choisis **Charger des exemples**
pour démarrer avec des données réalistes (que tu modifies ensuite), ou
**Commencer vide**.

---

## Aperçu sans backend (mode démo)

Pour voir l'app tourner immédiatement, sans Supabase, avec des données en mémoire :

```bash
VITE_DEMO=1 npm run dev
```

Rien n'est sauvegardé (tout repart à zéro au rechargement) — c'est uniquement une
vitrine. Le vrai stockage passe par les étapes 1 à 5 ci-dessus.

## Schéma des données

| Table | Contenu |
|-------|---------|
| `settings` | préférences (unité glycémie, Dexcom, vue calendrier par défaut) |
| `habits` / `habit_logs` | habitudes et leurs coches quotidiennes (séries, heatmap) |
| `notes` | brain dump |
| `events` | agenda + séances de sport (tag : nage/velo/course/pro/habit) |
| `projects` | missions pro (statut, avancement, échéance) |
| `budgets` / `finance_categories` | budget mensuel et dépenses par catégorie |

Toutes les tables sont protégées par Row Level Security : chaque personne ne voit
et ne modifie que ses propres lignes.
