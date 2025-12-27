# LK-cosmetics - Landing Page

Minimaliste et premium landing page pour LK-cosmetics Adaptive System, inspiré du style The Ordinary.

## Technologies

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context API (gestion du panier)
- Playwright (tests E2E)

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3004](http://localhost:3004) dans votre navigateur.

## Build

```bash
npm run build
npm start
```

## Tests E2E

Le projet utilise Playwright pour les tests end-to-end.

### Exécuter les tests

```bash
# Tous les tests
npm run test:e2e

# Interface utilisateur interactive
npm run test:e2e:ui

# Tests en mode visible (headed)
npm run test:e2e:headed

# Mode debug
npm run test:e2e:debug

# Voir le rapport HTML
npm run test:e2e:report
```

Voir [e2e/README.md](./e2e/README.md) pour plus de détails.

## Déploiement sur Netlify

### Prérequis
- Un compte GitHub
- Un compte Netlify

### Étapes de déploiement

1. **Créer un dépôt GitHub**
   ```bash
   # Ajouter tous les fichiers
   git add .
   git commit -m "Initial commit - LK Cosmetics landing page"
   
   # Créer un nouveau dépôt sur GitHub, puis :
   git remote add origin https://github.com/VOTRE_USERNAME/LK-cosmetics.git
   git branch -M main
   git push -u origin main
   ```

2. **Connecter à Netlify**
   - Allez sur [netlify.com](https://www.netlify.com)
   - Cliquez sur "Add new site" > "Import an existing project"
   - Connectez votre compte GitHub
   - Sélectionnez le dépôt `LK-cosmetics`
   - Netlify détectera automatiquement les paramètres :
     - **Build command**: `npm run build`
     - **Publish directory**: `.next`
   - Cliquez sur "Deploy site"

3. **Configuration automatique**
   - Le fichier `netlify.toml` configure automatiquement :
     - Le plugin Next.js pour Netlify
     - La version de Node.js (20)
     - Les paramètres de build

4. **Variables d'environnement** (si nécessaire)
   - Dans Netlify : Site settings > Environment variables
   - Ajoutez vos variables d'environnement si vous en avez

Le site sera déployé automatiquement à chaque push sur la branche `main`.

## Structure du projet

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   ├── checkout/           # Page de checkout
│   ├── thank-you/          # Page de remerciement
│   └── globals.css         # Styles globaux
├── components/             # Composants React
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   ├── CartModal.tsx
│   └── ...
├── context/
│   └── CartContext.tsx     # Context pour la gestion du panier
└── ...
```

## Fonctionnalités

- ✅ Header avec navigation et panier
- ✅ Section Hero avec CTA
- ✅ Description du produit
- ✅ Avantages et bénéfices
- ✅ Carte produit détaillée
- ✅ Composition du système
- ✅ Instructions d'utilisation
- ✅ FAQ interactive
- ✅ Section "À propos"
- ✅ Panier avec modal
- ✅ Page de checkout complète
- ✅ Page de remerciement

## Design

Le design suit les principes de The Ordinary :
- Fond clair et chaleureux (créme/off-white)
- Typographie minimaliste
- Beaucoup d'espace blanc
- Grille stricte
- Ton scientifique et calme

