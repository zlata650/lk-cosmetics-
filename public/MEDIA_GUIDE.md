# Guide d'ajout des médias (Vidéos et Images)

## Structure des dossiers

```
public/
├── images/
│   ├── product.jpg          # Image principale du produit
│   ├── product-1.jpg        # Images pour la galerie
│   ├── product-2.jpg
│   ├── product-3.jpg
│   └── product-4.jpg
└── videos/
    └── product-showcase.mp4  # Vidéo de présentation du produit
```

## Formats recommandés

### Images
- **Format**: JPG, WebP ou PNG
- **Résolution**: Minimum 1920x1080px pour les images full-width
- **Taille**: Optimisées pour le web (< 500KB par image)
- **Ratio**: 
  - Hero: 4:3 ou 16:9
  - Galerie: 1:1 (carré) ou 4:3
  - Full-width: 21:9 ou 16:9

### Vidéos
- **Format**: MP4 (H.264) ou WebM
- **Résolution**: 1920x1080px (Full HD) minimum
- **Durée**: 30-60 secondes recommandé
- **Taille**: Optimisée (< 10MB si possible)
- **Codec**: H.264 pour compatibilité maximale

## Comment ajouter vos médias

### 1. Images pour la galerie

Modifiez le tableau `galleryImages` dans `app/page.tsx`:

```typescript
const galleryImages = [
  {
    src: '/images/product-1.jpg',
    alt: 'Description de l\'image 1',
    caption: 'Légende optionnelle'
  },
  {
    src: '/images/product-2.jpg',
    alt: 'Description de l\'image 2',
    caption: 'Légende optionnelle'
  },
  // ... ajoutez plus d'images
]
```

### 2. Vidéo de présentation

Placez votre vidéo dans `/public/videos/product-showcase.mp4`

Le composant `ProductShowcase` l'utilisera automatiquement. Vous pouvez aussi spécifier une image de poster (thumbnail):

```typescript
<ProductShowcase
  videoSrc="/videos/product-showcase.mp4"
  videoPoster="/images/video-thumbnail.jpg"
  title="Votre titre"
  description="Votre description"
/>
```

### 3. Images full-width

Les images full-width sont utilisées pour créer des sections visuelles impactantes:

```typescript
<FullWidthImage
  src="/images/hero-image.jpg"
  alt="Description"
  caption="Texte optionnel en overlay"
  priority={true} // Pour les images above-the-fold
/>
```

## Optimisation des images

### Avant d'ajouter vos images:

1. **Compressez vos images** avec des outils comme:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/)

2. **Convertissez en WebP** pour de meilleures performances (Next.js le gère automatiquement)

3. **Utilisez les bonnes dimensions**:
   - Ne pas utiliser d'images trop grandes (max 2000px de large)
   - Next.js optimise automatiquement, mais des images bien dimensionnées sont plus rapides

## Optimisation des vidéos

### Avant d'ajouter vos vidéos:

1. **Compressez vos vidéos** avec:
   - [HandBrake](https://handbrake.fr/)
   - [FFmpeg](https://ffmpeg.org/)
   - [CloudConvert](https://cloudconvert.com/)

2. **Commandes FFmpeg recommandées**:
```bash
# Compression H.264
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -c:a aac -b:a 128k output.mp4

# Créer une version WebM
ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 30 -c:a libopus output.webm
```

3. **Créer une image poster**:
```bash
ffmpeg -i video.mp4 -ss 00:00:01 -vframes 1 poster.jpg
```

## Exemples de noms de fichiers

- `product-hero.jpg` - Image principale du hero
- `product-detail-1.jpg` - Détails du produit
- `product-in-use.jpg` - Produit en utilisation
- `product-results.jpg` - Résultats/avant-après
- `brand-story.jpg` - Histoire de la marque
- `video-showcase.mp4` - Vidéo principale
- `video-tutorial.mp4` - Vidéo tutoriel

## Notes importantes

- Tous les fichiers doivent être dans le dossier `public/`
- Les chemins commencent par `/` (ex: `/images/product.jpg`)
- Next.js optimise automatiquement les images via le composant `Image`
- Les vidéos doivent être hébergées localement ou via un CDN
- Pour de très grandes vidéos, considérez l'utilisation d'un service comme Vimeo ou YouTube avec embed










