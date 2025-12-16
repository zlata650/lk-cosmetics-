# Images du produit

## Ajout de l'image du produit

Le composant détecte automatiquement l'image si elle est présente dans ce dossier.

### Méthode 1 : Script automatique

```bash
./scripts/add-product-image.sh [chemin-vers-votre-image]
```

Exemple :
```bash
./scripts/add-product-image.sh ~/Downloads/product-photo.jpg
```

### Méthode 2 : Copie manuelle

1. Placez votre image dans ce dossier avec le nom `product.jpg` (ou `product.png`)
2. Formats supportés : JPG, PNG, WebP
3. Taille recommandée : 1200x900px minimum (ratio 4:3)

L'image sera automatiquement détectée et utilisée. Si l'image n'existe pas, un placeholder stylisé sera affiché.

### Optimisation

L'image sera automatiquement optimisée par Next.js Image component pour de meilleures performances.

