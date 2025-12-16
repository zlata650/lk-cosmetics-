# LK-cosmetics - Landing Page

Minimaliste et premium landing page pour LK-cosmetics Adaptive System, inspiré du style The Ordinary.

## Technologies

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context API (gestion du panier)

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

