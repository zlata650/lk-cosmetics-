'use client'

import { useCart } from '@/context/CartContext'
import { useTranslation } from '@/hooks/useTranslation'
import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'

const PRODUCT = {
  id: 'lk-adaptive-system',
  name: 'LK-cosmetics Adaptive System',
  price: 59,
}

export default function LuxuryHero() {
  const { addToCart } = useCart()
  const { t } = useTranslation()
  const productSectionRef = useRef<HTMLDivElement>(null)
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Lecture contrôlée de la vidéo hero :
  // à chaque fois que la section hero entre dans la zone de vision,
  // on lit la vidéo une fois complètement, puis on revient sur la frame 0 et on met en pause.
  useEffect(() => {
    const section = document.getElementById('hero')
    const videoEl = heroVideoRef.current

    if (!section || !videoEl) return

    const handlePlayOnce = () => {
      const v = heroVideoRef.current
      if (!v) return

      // on redémarre toujours depuis le tout début
      try {
        v.currentTime = 0
      } catch {
        // ignore seek errors
      }

      const onEnded = () => {
        // quand la vidéo est terminée, on revient sur 0s et on met en pause
        try {
          v.pause()
          v.currentTime = 0
        } catch {
          // ignore
        }
      }

      // on retire d'abord tout ancien listener pour éviter les doublons
      v.removeEventListener('ended', onEnded)
      v.addEventListener('ended', onEnded)

      const playPromise = v.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {
          v.removeEventListener('ended', onEnded)
        })
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          handlePlayOnce()
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
    }
  }, [])

  const handleAddToCart = () => {
    addToCart(PRODUCT)
  }

  const scrollToProduct = () => {
    productSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Image de fond élégante */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full bg-off-white">
          {/* Pattern subtil en arrière-plan */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)',
            }} />
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Texte */}
          <div 
            className={`order-2 lg:order-1 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="mb-8">
              {/* Badge premium */}
              <div className="inline-block mb-6">
                <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
                  {t('hero.badge')}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-dark-gray mb-6 leading-[1.1] tracking-tight">
                {t('hero.title')}
              </h1>
              
              {/* Sous-titre accrocheur */}
              <p className="text-base md:text-lg text-medium-gray leading-relaxed tracking-wide mb-8 max-w-xl">
                {t('hero.subtitle')}
              </p>

              {/* Points de confiance rapides */}
              <div className="flex flex-wrap gap-4 mb-8 text-xs text-medium-gray tracking-wide">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-dark-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{t('hero.trustPoints.hypoallergenic')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-dark-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{t('hero.trustPoints.madeInKorea')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-dark-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{t('hero.trustPoints.returnPolicy')}</span>
                </div>
              </div>

              <div className="mb-12">
                <p className="text-3xl md:text-4xl font-light text-dark-gray tracking-wide mb-2">
                  {t('hero.price')}
                </p>
                <p className="text-xs text-medium-gray tracking-wide uppercase mb-1">
                  {t('hero.priceLabel')}
                </p>
                <p className="text-[10px] text-medium-gray tracking-wide">
                  {t('hero.shipping')}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className="bg-dark-gray text-white px-10 py-3.5 text-xs font-light tracking-wider uppercase hover:opacity-80 transition-all duration-300 hover:scale-[1.02]"
              >
                {t('hero.addToCart')}
              </button>
              <button
                onClick={scrollToProduct}
                className="border border-dark-gray text-dark-gray px-10 py-3.5 text-xs font-light tracking-wider uppercase hover:bg-dark-gray hover:text-white transition-all duration-300"
              >
                {t('hero.learnMore')}
              </button>
            </div>
          </div>

          {/* Vidéo produit en hero (premier élément visuel) */}
          <div 
            className={`order-1 lg:order-2 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              {/* Décoration élégante */}
              <div className="absolute -inset-4 border border-light-gray opacity-50" />
              <div className="relative bg-cream p-8 md:p-12">
                <div className="relative w-full aspect-[4/3] bg-off-white overflow-hidden">
                  <video
                    ref={heroVideoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    src="/videos/video1.mp4"
                    muted
                    playsInline
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator élégant */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[10px] tracking-wider uppercase text-medium-gray">{t('common.scroll')}</span>
          <svg className="w-4 h-4 text-medium-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      <div ref={productSectionRef} className="absolute bottom-0" />
    </section>
  )
}

