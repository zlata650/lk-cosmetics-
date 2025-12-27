'use client'

import VideoHero from './VideoHero'
import Image from 'next/image'

interface ProductShowcaseProps {
  videoSrc?: string
  videoPoster?: string
  imageSrc?: string
  title?: string
  description?: string
}

export default function ProductShowcase({
  videoSrc,
  videoPoster,
  imageSrc,
  title = 'Продукт в действии',
  description
}: ProductShowcaseProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16 border-t border-light-gray">
      <div className="mb-10">
        <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-2 tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide max-w-2xl">
            {description}
          </p>
        )}
      </div>

      <div className="relative">
        {videoSrc ? (
          <VideoHero
            videoSrc={videoSrc}
            posterSrc={videoPoster}
            className="w-full"
          />
        ) : imageSrc ? (
          <div className="relative w-full aspect-video bg-off-white overflow-hidden">
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 100vw"
            />
          </div>
        ) : (
          <div className="relative w-full aspect-video bg-off-white flex items-center justify-center">
            <p className="text-sm text-medium-gray tracking-wide">
              Добавьте видео или изображение
            </p>
          </div>
        )}
      </div>
    </section>
  )
}










