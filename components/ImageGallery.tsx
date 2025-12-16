'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Image from 'next/image'
import { useState } from 'react'

interface ImageGalleryProps {
  images: {
    src: string
    alt: string
    caption?: string
  }[]
  className?: string
}

export default function ImageGallery({ images, className = '' }: ImageGalleryProps) {
  const { t } = useTranslation()
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!images || images.length === 0) {
    return null
  }

  return (
    <section className={`max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16 border-t border-light-gray ${className}`}>
      <div className="mb-10">
        <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-2 tracking-tight">
          {t('gallery.title')}
        </h2>
        <p className="text-xs text-medium-gray tracking-wide uppercase">
          {t('gallery.subtitle')}
        </p>
      </div>

      {/* Image principale */}
      <div className="mb-6">
        <div className="relative w-full aspect-[4/3] bg-off-white overflow-hidden">
          <Image
            src={images[selectedIndex].src}
            alt={images[selectedIndex].alt}
            fill
            className="object-cover transition-opacity duration-500"
            sizes="(max-width: 768px) 100vw, 100vw"
          />
          {images[selectedIndex].caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4">
              <p className="text-xs tracking-wide">{images[selectedIndex].caption}</p>
            </div>
          )}
        </div>
      </div>

      {/* Miniatures */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative aspect-square overflow-hidden border transition-all duration-300 ${
                selectedIndex === index
                  ? 'border-dark-gray opacity-100'
                  : 'border-light-gray opacity-60 hover:opacity-100'
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 25vw, 16vw"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

