# Instructions pour ajouter l'image du produit

## Format de l'image

Placez votre image dans ce dossier avec l'un de ces noms :
- `product.jpg` (recommandé)
- `product.png`
- `product.webp`
- `product.svg` (déjà créé comme placeholder)

## Taille recommandée

- **Dimensions** : 1200x900px minimum (ratio 4:3)
- **Format** : JPG, PNG, WebP ou SVG
- **Poids** : < 500KB pour de meilleures performances

## Comment ajouter votre image

### Méthode 1 : Glisser-déposer
1. Ouvrez le dossier `/public/images/` dans votre explorateur de fichiers
2. Glissez votre image dans ce dossier
3. Renommez-la en `product.jpg`

### Méthode 2 : Terminal
```bash
# Copier votre image
cp ~/Downloads/votre-image.jpg public/images/product.jpg
```

### Méthode 3 : Script helper
```bash
./scripts/add-product-image.sh ~/Downloads/votre-image.jpg
```

## Détection automatique

Le composant essaiera automatiquement de charger l'image dans cet ordre :
1. `product.jpg`
2. `product.png`
3. `product.webp`
4. `product.svg` (placeholder actuel)

Si aucune image n'est trouvée, un placeholder stylisé sera affiché.










