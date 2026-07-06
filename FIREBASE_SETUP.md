# Brancher Cadence à Firebase (synchro multi-appareils)

Firebase te donne une base (Firestore) + des comptes + la **synchronisation
entre appareils** (téléphone ↔ PC), gratuitement et sans serveur à héberger.
Contrairement à Supabase, il n'y a **pas** de limite « 2 projets ». ~5 minutes.

## 1. Créer le projet

1. Va sur [console.firebase.google.com](https://console.firebase.google.com) →
   **Ajouter un projet**. Donne-lui un nom, tu peux désactiver Google Analytics.

## 2. Activer l'authentification par e-mail

1. Menu **Build → Authentication** → **Get started**.
2. Onglet **Sign-in method** → active **Email/Password** → **Save**.

## 3. Créer la base Firestore

1. Menu **Build → Firestore Database** → **Create database**.
2. Choisis une région proche, démarre en **production mode** (les règles ci-dessous
   sécurisent l'accès).
3. Onglet **Rules** : remplace tout par le contenu de
   [`firestore.rules`](./firestore.rules) puis **Publish**. (Chaque personne ne
   peut lire/écrire que ses propres données.)

## 4. Récupérer la config web

1. **Project settings** (roue crantée) → onglet **General**.
2. Section **Your apps** → clique l'icône **Web** (`</>`) → enregistre l'app.
3. Firebase affiche un objet `firebaseConfig`. Reporte les valeurs dans un fichier
   `.env` à la racine (copie `.env.example`) :

   ```
   VITE_FIREBASE_API_KEY=AIza...
   VITE_FIREBASE_AUTH_DOMAIN=ton-projet.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=ton-projet
   VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef
   ```

   > Ces valeurs sont **publiques** par conception : la sécurité est assurée par
   > les règles Firestore de l'étape 3, pas par le secret de la clé.

## 5. Lancer

```bash
npm install
npm run dev
```

Crée ton compte sur l'écran de connexion, puis **Charger des exemples** ou
**Commencer vide**. Connecte-toi avec le même compte sur ton téléphone → tes
données te suivent.

---

## Où sont mes données ?

Sous `users/{ton-uid}/` dans Firestore, une sous-collection par type :
`settings`, `habits`, `habit_logs`, `notes`, `events`, `projects`, `budgets`,
`finance_categories`. Tu peux les inspecter dans **Firestore Database → Data**.

## Quotas gratuits (plan Spark)

Largement suffisant pour un usage perso : ~50 000 lectures et 20 000 écritures
par jour, 1 Gio de stockage. Aucune carte bancaire requise.
