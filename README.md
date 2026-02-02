# Rescuer

Application pour localiser les animaux perdus et errants.

## Structure du projet

```
Rescuer/
├── Rescuer-web/          # Application web (Next.js 15)
├── Rescuer-mobile/       # Application mobile (Expo/React Native)
├── packages/
│   ├── types/            # Types TypeScript partagés
│   ├── schemas/          # Schemas de validation Zod
│   ├── api/              # Client Supabase partagé
│   └── utils/            # Utilitaires partagés
└── supabase/             # Migrations et seeds
```

## Prerequis

- Node.js 20+
- pnpm 9+
- Un compte [Supabase](https://supabase.com)

## Installation

```bash
# Installer les dependances
pnpm install

# Copier le fichier d'environnement
cp .env.example .env.local
```

## Configuration

### 1. Supabase

1. Creer un projet sur [Supabase](https://supabase.com)
2. Aller dans **SQL Editor** et executer les migrations :
   - `supabase/migrations/001_initial_schema.sql`
3. Aller dans **Storage** et creer un bucket `report-images` (public)
4. Copier l'URL et la cle anon dans `.env.local`

### 2. Variables d'environnement

```bash
# .env.local (a la racine du projet)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Variables Expo (pour le mobile)
EXPO_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

## Developpement

### Application Web

```bash
# Demarrer le serveur de developpement
pnpm dev:web

# Ouvrir http://localhost:3000
```

### Application Mobile

```bash
# Demarrer Expo
pnpm dev:mobile

# Scanner le QR code avec l'app Expo Go (iOS/Android)
```

## Scripts disponibles

```bash
pnpm dev           # Demarrer tous les projets
pnpm dev:web       # Demarrer uniquement le web
pnpm dev:mobile    # Demarrer uniquement le mobile
pnpm build         # Build de production
pnpm lint          # Linter
pnpm typecheck     # Verification des types
```

## Fonctionnalites V1

- Carte interactive avec signalements (OpenStreetMap)
- Signaler un animal perdu (avec photo, localisation, description)
- Signaler un animal trouve
- Filtres par type et espece
- Page de details d'un signalement
- Contact direct (telephone/email)
- Expiration automatique apres 30 jours

## Stack technique

| Composant | Technologie |
|-----------|-------------|
| Web | Next.js 15, React, TypeScript |
| Mobile | Expo, React Native |
| Cartes Web | Leaflet + OpenStreetMap (gratuit) |
| Cartes Mobile | react-native-maps (Apple Maps / Google Maps natif) |
| Backend | Supabase (PostgreSQL) |
| State | Zustand + TanStack Query |
| Validation | Zod + React Hook Form |
| UI Web | Tailwind CSS, shadcn/ui |

## Donnees de test

Pour ajouter des donnees de test :

```sql
-- Executer dans Supabase SQL Editor
-- Contenu de supabase/seed.sql
```

## Deploiement

### Web (Vercel)

1. Connecter le repo a Vercel
2. Configurer les variables d'environnement
3. Deployer

### Mobile (EAS Build)

```bash
cd Rescuer-mobile
npx eas build --platform all
```
