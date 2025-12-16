'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ProductImageProps {
  className?: string
}

export default function ProductImage({ className = '' }: ProductImageProps) {
  const [imageError, setImageError] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Essayer différents formats d'image dans l'ordre
  const imagePaths = [
    '/images/product.jpg',
    '/images/product.png',
    '/images/product.webp',
    '/images/product.svg',
  ]
  
  const imagePath = imagePaths[currentImageIndex]

  // Essayer d'afficher l'image, si erreur, essayer le format suivant ou afficher le placeholder
  const handleImageError = () => {
    if (currentImageIndex < imagePaths.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1)
    } else {
      setImageError(true)
    }
  }

  return (
    <div className={`relative ${className}`}>
      {!imageError ? (
        <div className="relative w-full aspect-[4/3] bg-cream">
          <Image
            src={imagePath}
            alt="LK-cosmetics Adaptive System"
            fill
            className="object-contain"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={handleImageError}
          />
        </div>
      ) : (
        <Placeholder className={className} />
      )}
    </div>
  )
}

function Placeholder({ className }: { className: string }) {

  // Placeholder stylisé représentant le produit - basé sur le design réel
  return (
    <div className={`relative ${className}`}>
      <div className="relative w-full aspect-[4/3] bg-cream border border-light-gray p-6 md:p-8 flex items-center justify-center">
        <div className="w-full max-w-lg">
          {/* Boîte ouverte avec couvercle et base */}
          <div className="bg-cream border border-light-gray">
            {/* Couvercle avec instructions */}
            <div className="p-6 pb-4 border-b border-light-gray">
              {/* Logo LK et lignes décoratives */}
              <div className="text-center mb-4">
                <div className="text-3xl font-light text-dark-gray mb-3 tracking-wider">LK</div>
                {/* Lignes géométriques art déco */}
                <div className="flex justify-center gap-2 mb-4">
                  <div className="w-8 h-px bg-light-gray"></div>
                  <div className="w-12 h-px bg-light-gray"></div>
                  <div className="w-8 h-px bg-light-gray"></div>
                </div>
              </div>
              
              {/* Représentation des produits sur le couvercle */}
              <div className="flex justify-center items-center gap-3 mb-4">
                {/* Hydra Collagen Booster */}
                <div className="w-10 h-12 bg-off-white border border-light-gray rounded-sm"></div>
                {/* Cream Base */}
                <div className="w-14 h-10 bg-off-white border border-light-gray rounded-sm"></div>
                {/* Energy & Glow Booster */}
                <div className="w-10 h-12 bg-off-white border border-light-gray rounded-sm"></div>
              </div>
              
              {/* Instructions */}
              <div className="flex justify-center gap-6 pt-3 border-t border-light-gray">
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-1 flex items-center justify-center">
                    <svg className="w-6 h-6 text-light-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <p className="text-xs text-medium-gray tracking-wider uppercase">MIX TOGETHER</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-1 flex items-center justify-center">
                    <svg className="w-6 h-6 text-light-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </div>
                  <p className="text-xs text-medium-gray tracking-wider uppercase">APPLY TO FACE</p>
                </div>
              </div>
            </div>
            
            {/* Base de la boîte avec les produits réels */}
            <div className="p-6 pt-4">
              <div className="flex justify-center items-end gap-4">
                {/* Hydra Collagen Booster - bouteille avec pipette */}
                <div className="text-center">
                  <div className="w-10 h-16 bg-cream border border-light-gray rounded-sm mb-2 mx-auto relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-light-gray border border-light-gray rounded-full"></div>
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1 h-2 bg-light-gray"></div>
                  </div>
                  <p className="text-[10px] text-medium-gray leading-tight tracking-wide">HYDRA<br/>COLLAGEN</p>
                </div>
                
                {/* Cream Base - pot plus large */}
                <div className="text-center">
                  <div className="w-16 h-12 bg-cream border border-light-gray rounded-sm mb-2 mx-auto relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-2 bg-light-gray rounded-t-sm"></div>
                  </div>
                  <p className="text-[10px] text-medium-gray tracking-wide">CREAM<br/>BASE</p>
                </div>
                
                {/* Energy & Glow Booster - bouteille avec pipette */}
                <div className="text-center">
                  <div className="w-10 h-16 bg-cream border border-light-gray rounded-sm mb-2 mx-auto relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-light-gray border border-light-gray rounded-full"></div>
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1 h-2 bg-light-gray"></div>
                  </div>
                  <p className="text-[10px] text-medium-gray leading-tight tracking-wide">ENERGY<br/>& GLOW</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Note pour ajouter une vraie image */}
          <p className="text-xs text-medium-gray text-center mt-4 tracking-wide">
            Placez votre image dans /public/images/product.jpg pour utiliser la photo réelle
          </p>
        </div>
      </div>
    </div>
  )
}

