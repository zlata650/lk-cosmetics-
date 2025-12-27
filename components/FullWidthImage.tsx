'use client'

import Image from 'next/image'

interface FullWidthImageProps {
  src: string
  alt: string
  caption?: string
  className?: string
  priority?: boolean
}

export default function FullWidthImage({
  src,
  alt,
  caption,
  className = '',
  priority = false
}: FullWidthImageProps) {
  return (
    <section className={`relative w-full ${className}`}>
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="100vw"
        />
        {/* Overlay subtil pour le texte */}
        {caption && (
          <div className="absolute inset-0 bg-black/20 flex items-end">
            <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-8 md:pb-12">
              <p className="text-sm md:text-base text-white tracking-wide max-w-2xl">
                {caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}










