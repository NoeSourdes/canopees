# CLAUDE.md - Canopées

## Aperçu du projet

**Canopées** est le site vitrine responsive d'une société d'espaces verts basée à Lespinasse (31), créée en 2020 par Bob et Tom.

La société est spécialisée dans la création et l'entretien d'espaces verts pour les particuliers, les professionnels et les collectivités territoriales. Ses activités :

- Conception et réalisation d'espaces verts
- Entretien des espaces verts
- Taille des haies
- Élagage et abatage d'arbres
- Valorisation des déchets verts (compostage)

Le projet se décompose en **deux MSPR** (Mises en Situation Professionnelle Reconstituées) :

- **MSPR 1 — Front-end** : site vitrine responsive (Next.js / React) ✅ FAIT
- **MSPR 2 — Back-end** : base de données PostgreSQL, Server Actions, back-office admin sécurisé

> Le cahier des charges MSPR 2 prévoit Symfony + API Platform, mais on fait tout en **Next.js fullstack** avec **Prisma + PostgreSQL + Server Actions** (même résultat fonctionnel, stack unifiée).

## Stack technique

### Front-end (MSPR 1 — installé)

- **Framework** : Next.js 16.2.1 (App Router, React 19.2.4)
- **UI** : Tailwind CSS 4 + shadcn/ui (style `radix-nova`) + Radix UI
- **Icons** : Lucide React
- **Carousel** : Embla Carousel React
- **Charts** : Recharts (pour le back-office / stats)
- **Notifications** : Sonner (toasts)
- **Thème** : next-themes (light/dark mode)
- **Date** : date-fns
- **Package manager** : pnpm 10.28.0
- **Langage** : TypeScript 5 (strict mode)

### Back-end (MSPR 2 — à installer)

- **ORM** : Prisma (schéma déclaratif, migrations, client typé)
- **Base de données** : PostgreSQL
- **Validation** : Zod (schémas de validation côté client et serveur)
- **Server Actions** : next-safe-action (actions sécurisées avec validation Zod intégrée)
- **Auth** : NextAuth.js v5 (Auth.js) avec credentials provider (login/mot de passe)
- **Hashage** : bcrypt (hashage des mots de passe admin)
- **Upload images** : stockage local `public/uploads/` ou S3 (à décider)

## Configuration détaillée

### shadcn/ui

- **Style** : `radix-nova` (Base UI)
- **Config** : `components.json`
- **Base color** : `neutral`
- **CSS variables** : activées (OKLCH color space dans `globals.css`)
- **56 composants installés** : Button, Card, Dialog, Carousel, Table, Form, Input, Textarea, Select, Navigation Menu, Sheet, Drawer, Tabs, Badge, etc.
- **Ajouter un composant** : `pnpm dlx shadcn@latest add <nom>`
- **Aliases** : `@/components`, `@/components/ui`, `@/lib`, `@/hooks`

### Tailwind CSS 4

- **PostCSS** : `postcss.config.mjs` avec `@tailwindcss/postcss`
- **CSS** : `app/globals.css` — thème custom avec variables CSS OKLCH
- **Pas de `tailwind.config`** : Tailwind v4 utilise CSS-first config
- **Animations** : `tw-animate-css` installé

### TypeScript

- **Target** : ES2017
- **Strict** : activé
- **Module** : ESNext avec résolution `bundler`
- **Path aliases** : `@/*` → `./*`
- **JSX** : `react-jsx`
- **Incremental** : activé

### ESLint

- **Config** : `eslint.config.mjs` (flat config ESLint 9)
- **Règles** : `next/core-web-vitals` + `next/typescript`
- **Ignorés** : `.next/`, `out/`, `build/`

### Prisma (à configurer)

- **Schéma** : `prisma/schema.prisma`
- **Client** : `lib/prisma.ts` — singleton pattern pour éviter les connexions multiples en dev
- **Provider** : `postgresql`
- **Variables d'env** :
  - `DATABASE_URL` — connection string PostgreSQL (runtime + migrations)
- **Commandes** :
  - `pnpm prisma migrate dev` — créer/appliquer migrations
  - `pnpm prisma generate` — regénérer le client typé
  - `pnpm prisma studio` — interface visuelle de la DB
  - `pnpm prisma db seed` — peupler la DB avec les données initiales

### NextAuth.js v5 (à configurer)

- **Config** : `auth.ts` à la racine
- **Provider** : Credentials (email + mot de passe hashé bcrypt)
- **Session strategy** : JWT
- **Middleware** : `middleware.ts` pour protéger les routes `/admin/*`
- **Variables d'env** :
  - `NEXTAUTH_SECRET` — secret pour signer les JWT
  - `NEXTAUTH_URL` — URL de base (dev: `http://localhost:3000`)

## Cahier des charges — Pages du site

### Pages publiques (MSPR 1 — ✅ FAIT)

1. **Page d'accueil** (`/`) — slider hero, présentation, public cible, carrousel réalisations
2. **Qui sommes-nous** (`/qui-sommes-nous`) — bio de Bob et Tom avec photos
3. **Prestations** (`/prestations`) — cartes par prestation + modale galerie photos
4. **Tarifs** (`/tarifs`) — grille tarifaire
5. **Contact & Devis** (`/contact`) — formulaire + plan d'accès
6. **Mentions légales** (`/mentions-legales`)
7. **CGU** (`/cgu`)
8. **CGV** (`/cgv`)

### Back-office admin (MSPR 2 — À FAIRE)

Sécurisé par **login/mot de passe**. L'administrateur peut :

- Gérer les photos du slider (CRUD + ordre + activer/désactiver)
- Gérer les textes et photos des différentes pages
- Gérer les tarifs (CRUD)
- Lire / supprimer les messages de contact
- Modifier son profil (nom, email, mot de passe)

### Navigation & Footer (✅ FAIT)

- Navbar responsive avec top-bar + menu mobile (Sheet)
- Footer avec liens légaux + coordonnées

## Modèle de données — PostgreSQL / Prisma

### Schéma cible (`prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String
  role      String   @default("ADMIN")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Slide {
  id        String   @id @default(cuid())
  imageUrl  String
  altText   String
  order     Int
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Prestation {
  id           String        @id @default(cuid())
  title        String
  description  String
  imageUrl     String
  order        Int
  realisations Realisation[]
  tarifs       Tarif[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
}

model Realisation {
  id           String     @id @default(cuid())
  prestationId String
  prestation   Prestation @relation(fields: [prestationId], references: [id], onDelete: Cascade)
  imageUrl     String
  caption      String?
  createdAt    DateTime   @default(now())
}

model Tarif {
  id           String     @id @default(cuid())
  prestationId String
  prestation   Prestation @relation(fields: [prestationId], references: [id], onDelete: Cascade)
  label        String
  price        String
  unit         String?
  description  String?
  order        Int        @default(0)
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt
}

model Message {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  subject   String
  body      String
  isRead    Boolean  @default(false)
  createdAt DateTime @default(now())
}

model Page {
  id        String   @id @default(cuid())
  slug      String   @unique
  section   String
  content   Json
  updatedAt DateTime @updatedAt
}

model Setting {
  id    String @id @default(cuid())
  key   String @unique
  value String
}
```

### Relations

- `Prestation` 1 → N `Realisation` (une prestation a plusieurs photos de réalisations)
- `Prestation` 1 → N `Tarif` (une prestation a plusieurs lignes tarifaires)
- Suppression en cascade : si une prestation est supprimée, ses réalisations et tarifs le sont aussi

## Ce qui existe (MSPR 1 — ✅)

- Site vitrine complet : 8 pages publiques fonctionnelles
- Charte graphique Canopées (OKLCH) appliquée
- Navbar responsive (top-bar bleu + nav blanche + téléphone)
- Footer avec navigation, liens légaux, coordonnées
- 56 composants shadcn/ui installés
- Carousel Embla, Dialog, Table, Badge, Sheet, etc.
- Logo dans `public/img/logo-canopees.png`
- Photos Unsplash (à remplacer par les vraies photos)

## Ce qui reste à construire (MSPR 2)

### Étape 1 — Infrastructure

- [ ] Installer Prisma : `pnpm add prisma @prisma/client` + `pnpm add -D prisma`
- [ ] Créer `prisma/schema.prisma` avec le modèle ci-dessus
- [ ] Configurer `.env` avec `DATABASE_URL` PostgreSQL
- [ ] Lancer `pnpm prisma migrate dev --name init` pour créer les tables
- [ ] Créer `lib/prisma.ts` (singleton client)
- [ ] Créer un script `prisma/seed.ts` pour l'admin initial + données de base

### Étape 2 — Validation & Actions

- [ ] Installer Zod : `pnpm add zod`
- [ ] Installer next-safe-action : `pnpm add next-safe-action`
- [ ] Créer `lib/safe-action.ts` (client safe action)
- [ ] Créer les schémas Zod dans `lib/validations/` :
  - `message.ts` — `SendMessageSchema`
  - `prestation.ts` — `CreatePrestationSchema`, `UpdatePrestationSchema`
  - `tarif.ts` — `CreateTarifSchema`, `UpdateTarifSchema`
  - `slide.ts` — `CreateSlideSchema`, `UpdateSlideSchema`
  - `auth.ts` — `LoginSchema`, `UpdateProfileSchema`

### Étape 3 — Authentification

- [ ] Installer NextAuth.js v5 : `pnpm add next-auth@beta` + `pnpm add bcrypt` + `pnpm add -D @types/bcrypt`
- [ ] Configurer `auth.ts` avec credentials provider
- [ ] Créer `middleware.ts` pour protéger `/admin/*`
- [ ] Créer la page `/admin/login` (formulaire email/mot de passe)

### Étape 4 — Connecter le front aux données

- [ ] Modifier les pages publiques pour lire les données depuis Prisma (slides, prestations, tarifs, réalisations)
- [ ] Connecter le formulaire de contact à une Server Action qui écrit en DB
- [ ] Ajouter les toasts Sonner pour le feedback utilisateur

### Étape 5 — Back-office admin

- [ ] Layout admin (`/admin/layout.tsx`) avec sidebar de navigation
- [ ] Dashboard (`/admin/page.tsx`) — stats (nb messages non lus, nb prestations, etc.)
- [ ] Gestion des slides (`/admin/slides/page.tsx`) — CRUD + réordonnement + toggle actif
- [ ] Gestion des prestations (`/admin/prestations/page.tsx`) — CRUD + réordonnement
- [ ] Gestion des réalisations (`/admin/realisations/page.tsx`) — CRUD avec upload photo
- [ ] Gestion des tarifs (`/admin/tarifs/page.tsx`) — CRUD
- [ ] Gestion des messages (`/admin/messages/page.tsx`) — liste, lecture, suppression, marquer comme lu
- [ ] Profil admin (`/admin/profil/page.tsx`) — modifier nom, email, mot de passe

### Étape 6 — Déploiement

- [ ] Configurer la DB PostgreSQL en production (Neon, Supabase, Railway, etc.)
- [ ] Déployer sur Vercel
- [ ] Lancer les migrations en production
- [ ] Créer le compte admin initial via le seed

## Commandes disponibles

```sh
pnpm run dev              # Lancer le serveur de dev
pnpm run build            # Build production
pnpm run lint             # Linter (ESLint)
pnpm run start            # Lancer en production
pnpm prisma migrate dev   # Créer/appliquer migrations
pnpm prisma generate      # Regénérer le client Prisma
pnpm prisma studio        # Interface visuelle DB
pnpm prisma db seed       # Peupler la DB
```

## Workflow de développement

1. Faire les modifications
2. Lancer `pnpm run lint` pour vérifier le code
3. Lancer `pnpm run build` pour vérifier que ça compile
4. Avant de commit : s'assurer que lint + build passent

## Style & Conventions de code

- Préférez `type` à `interface` ; n'utilisez jamais `enum` TS (utilisez `@default("VALUE")` dans Prisma)
- Noms de variables descriptifs
- Fonctions petites et focalisées
- Gérez explicitement les erreurs, ne les ignorez pas
- Pas de type `any` sans approbation explicite
- UI : respecter la **charte graphique Canopées** (voir section Design System)

### Conventions Prisma

- Schéma dans `prisma/schema.prisma`
- Noms des modèles en **PascalCase** singulier (`Prestation`, pas `prestations`)
- Noms des champs en **camelCase**
- Toujours inclure `createdAt` et `updatedAt` sur les modèles modifiables
- Client singleton dans `lib/prisma.ts`
- Ne jamais faire de requêtes SQL directes — toujours passer par le client Prisma

### Conventions Zod

- Tous les schémas dans `lib/validations/<domaine>.ts`
- Nommer les schémas : `<Action><Entité>Schema` (ex: `SendMessageSchema`, `CreatePrestationSchema`)
- Exporter les types inférés : `type SendMessageInput = z.infer<typeof SendMessageSchema>`
- Toujours valider les inputs côté serveur (même si validé côté client)

### Conventions next-safe-action

- Client safe action dans `lib/safe-action.ts`
- Actions dans `app/<route>/actions.ts` ou `lib/actions/<domaine>.ts`
- Toujours utiliser `.schema()` avec un schéma Zod
- Retourner des objets typés `{ success: boolean, data?: T, error?: string }`
- Créer un client `authActionClient` avec middleware d'auth pour les actions admin

### Conventions NextAuth.js

- Config dans `auth.ts` à la racine
- Middleware dans `middleware.ts` — protéger toutes les routes `/admin` sauf `/admin/login`
- Utiliser `auth()` côté serveur pour récupérer la session
- Utiliser `useSession()` côté client uniquement quand nécessaire
- Hashage bcrypt avec salt rounds = 12

## Structure du projet (cible)

```
app/
  layout.tsx                  # Root layout (navbar + footer)
  globals.css                 # Tailwind CSS 4 + thème Canopées OKLCH
  page.tsx                    # Page d'accueil
  qui-sommes-nous/page.tsx    # Qui sommes-nous
  prestations/page.tsx        # Prestations
  tarifs/page.tsx             # Tarifs
  contact/
    page.tsx                  # Page contact + devis
    actions.ts                # Server action envoi formulaire
  mentions-legales/page.tsx   # Mentions légales
  cgu/page.tsx                # CGU
  cgv/page.tsx                # CGV
  admin/
    layout.tsx                # Layout admin (sidebar + auth check)
    page.tsx                  # Dashboard admin
    login/page.tsx            # Connexion admin
    slides/page.tsx           # Gestion slides
    prestations/page.tsx      # Gestion prestations
    realisations/page.tsx     # Gestion réalisations
    tarifs/page.tsx           # Gestion tarifs
    messages/page.tsx         # Gestion messages
    profil/page.tsx           # Profil admin
components/
  ui/                         # 56 composants shadcn/ui
  layout/
    top-bar.tsx               # Barre contact bleu
    navbar.tsx                # Navigation responsive
    footer.tsx                # Footer
  home/                       # Composants page d'accueil
  prestations/                # Cartes + modale galerie
  contact/                    # Formulaire + carte
  qui-sommes-nous/            # Fondateurs + valeurs
  admin/                      # Composants back-office
    sidebar.tsx
    data-table.tsx
    image-upload.tsx
    stats-card.tsx
hooks/
  use-mobile.ts               # Hook détection mobile
lib/
  utils.ts                    # cn() helper
  prisma.ts                   # Client Prisma singleton
  safe-action.ts              # Client next-safe-action
  validations/                # Schémas Zod
    message.ts
    prestation.ts
    tarif.ts
    slide.ts
    auth.ts
  actions/                    # Server actions
    messages.ts
    prestations.ts
    tarifs.ts
    slides.ts
    auth.ts
auth.ts                       # Config NextAuth.js v5
middleware.ts                  # Protection routes admin
prisma/
  schema.prisma               # Modèle de données
  migrations/                 # Migrations SQL
  seed.ts                     # Données initiales
public/
  img/                        # Logo + images statiques
  uploads/                    # Images uploadées par l'admin
.env                          # Variables d'environnement (gitignored)
components.json               # Config shadcn/ui
```

## Variables d'environnement (`.env`)

```env
DATABASE_URL="postgresql://user:password@localhost:5432/canopees"
NEXTAUTH_SECRET="un-secret-tres-long-et-aleatoire"
NEXTAUTH_URL="http://localhost:3000"
```

## Choses à NE PAS faire

- Ne pas utiliser `any` en TypeScript sans approbation
- Ne pas sauter la gestion d'erreur
- Ne pas commiter sans lancer lint au préalable
- Ne pas faire de changements breaking d'API sans discussion
- Ne pas référencer des scripts npm qui n'existent pas (vérifier `package.json`)
- Ne pas faire de requêtes SQL directes — toujours Prisma
- Ne pas créer de server actions sans validation Zod via next-safe-action
- Ne pas ignorer les erreurs retournées par les safe actions
- Ne pas utiliser de libs UI tierces — toujours shadcn/ui + Radix
- Ne pas mettre de couleurs en dur — toujours utiliser les variables CSS / classes Tailwind
- Ne pas stocker de mots de passe en clair — toujours bcrypt
- Ne pas commiter le fichier `.env`

## Patterns spécifiques

- **Composants UI** : shadcn/ui + Radix (56 composants déjà installés)
- **Carousel/Slider** : Embla Carousel via `<Carousel />`
- **Modales** : `<Dialog />` de shadcn/ui
- **Formulaires** : `<Input />`, `<Textarea />`, `<Select />` de shadcn/ui
- **Notifications** : Sonner (`<Toaster />`) pour les feedbacks
- **Tables admin** : `<Table />` de shadcn/ui
- **Responsive** : mobile-first, hook `useIsMobile()` si besoin
- **Images** : `next/image` pour l'optimisation
- **Thème** : light mode = mode principal
- **Validation** : Zod pour tous les inputs
- **Server Actions** : next-safe-action avec schéma Zod
- **DB** : toujours Prisma, jamais de SQL direct
- **Auth** : NextAuth.js v5 avec credentials + middleware
- **Hashage** : bcrypt, salt rounds 12

## Design System — Charte Graphique Canopées (`globals.css`)

Le thème reflète l'identité nature/végétale de Canopées. **Light mode = mode principal**.

### Palette de couleurs (charte graphique officielle)

| Couleur | Hex       | OKLCH exact                   | Usage                          |
| ------- | --------- | ----------------------------- | ------------------------------ |
| Bleu    | `#2a4b9b` | `oklch(0.4348 0.1364 264.52)` | Principal, titres, CTA, liens  |
| Mauve   | `#692b85` | `oklch(0.4192 0.1504 313.51)` | Secondaire, accents, hover     |
| Vert    | `#098136` | `oklch(0.5276 0.1470 148.71)` | Nature, succès, badges éco     |
| Orange  | `#f1a80f` | `oklch(0.7821 0.1614 76.94)`  | Tarifs, mises en avant, badges |
| Rose    | `#da4d66` | `oklch(0.6182 0.1762 13.40)`  | Décoratif, highlights          |
| Rouge   | `#b23b53` | `oklch(0.5290 0.1543 12.17)`  | Erreurs, destructive           |

### Mapping des variables CSS

| Variable        | Light               | Rôle               |
| --------------- | ------------------- | ------------------ |
| `--primary`     | Bleu `#2a4b9b`      | CTA, titres, focus |
| `--secondary`   | Mauve `#692b85`     | Accents, hover     |
| `--accent`      | Vert `#098136`      | Nature, succès     |
| `--destructive` | Rouge `#b23b53`     | Erreurs, danger    |
| `--background`  | Blanc cassé / crème | Fond principal     |
| `--foreground`  | Gris très foncé     | Texte principal    |
| `--muted`       | Gris très clair     | Fond secondaire    |
| `--card`        | Blanc pur           | Fond de carte      |
| `--border`      | Gris clair          | Bordures           |
| `--ring`        | = primary (bleu)    | Focus ring         |

### Informations de la société

- **Nom** : Canopées
- **Fondateurs** : Bob et Tom
- **Année de création** : 2020
- **Adresse** : Lespinasse, 31150, France
- **Activité** : Création et entretien d'espaces verts
- **Clientèle** : Particuliers, professionnels, collectivités territoriales

---

_Mettez à jour ce fichier en continu. Chaque erreur de Claude est une opportunité d'apprentissage._
