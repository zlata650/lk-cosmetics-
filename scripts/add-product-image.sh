#!/bin/bash

# Script pour ajouter l'image du produit
# Usage: ./scripts/add-product-image.sh [chemin-vers-image]

IMAGE_DIR="public/images"
IMAGE_NAME="product.jpg"

if [ -z "$1" ]; then
    echo "Usage: ./scripts/add-product-image.sh [chemin-vers-image]"
    echo ""
    echo "Exemples:"
    echo "  ./scripts/add-product-image.sh ~/Downloads/product-photo.jpg"
    echo "  ./scripts/add-product-image.sh ./product-image.png"
    exit 1
fi

SOURCE_IMAGE="$1"

if [ ! -f "$SOURCE_IMAGE" ]; then
    echo "Erreur: Le fichier '$SOURCE_IMAGE' n'existe pas."
    exit 1
fi

# Créer le dossier s'il n'existe pas
mkdir -p "$IMAGE_DIR"

# Copier et renommer l'image
cp "$SOURCE_IMAGE" "$IMAGE_DIR/$IMAGE_NAME"

echo "✅ Image ajoutée avec succès: $IMAGE_DIR/$IMAGE_NAME"
echo ""
echo "L'image sera automatiquement détectée et utilisée sur le site."










