'use client'

import { useEffect, useRef } from 'react'
import { useCart } from '@/context/CartContext'
import { useTranslation } from '@/hooks/useTranslation'

const PRODUCT = {
  id: 'lk-adaptive-system',
  name: 'LK-cosmetics Adaptive System',
  price: 59,
}

export default function ProductCard() {
  const { addToCart } = useCart()
  const { t } = useTranslation()
  const videoRef = useRef<HTMLVideoElement>(null)

  // Lecture contrôlée de la vidéo: 
  // à chaque fois que la section produit entre dans la zone de vision,
  // on joue la vidéo une fois complètement, puis on revient sur 0s et on met en pause.
  useEffect(() => {
    const section = document.getElementById('product')
    const videoEl = videoRef.current

    if (!section || !videoEl) return

    const handlePlayOnce = () => {
      const v = videoRef.current
      if (!v) return

      try {
        v.currentTime = 0
      } catch {
        // ignore seek errors
      }

      const onEnded = () => {
        try {
          v.pause()
          v.currentTime = 0
        } catch {
          // ignore
        }
      }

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

  return (
    <section id="product" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div className="sticky top-24">
          <div className="relative">
            <div className="absolute -inset-4 border border-light-gray opacity-50" />
            <div className="relative bg-cream p-8 md:p-12">
              <div className="relative w-full aspect-[4/3] bg-off-white overflow-hidden">
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  src="/videos/video4.mp4"
                  muted
                  playsInline
                  poster="/images/product.jpg"
                />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="mb-10">
            <div className="inline-block mb-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
                {t('productCard.badge')}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-4 tracking-tight">
              {t('productCard.name')}
            </h2>
            
            {/* Badges de confiance */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-[10px] px-3 py-1 border border-light-gray text-medium-gray tracking-wide uppercase">
                ✓ {t('hero.trustPoints.hypoallergenic')}
              </span>
              <span className="text-[10px] px-3 py-1 border border-light-gray text-medium-gray tracking-wide uppercase">
                🇰🇷 {t('hero.trustPoints.madeInKorea')}
              </span>
              <span className="text-[10px] px-3 py-1 border border-light-gray text-medium-gray tracking-wide uppercase">
                🔬 {t('trustBadges.items.science.title')}
              </span>
            </div>

            <div className="mb-6">
              <p className="text-2xl font-light text-dark-gray tracking-wide mb-1">
                {t('productCard.price')}
              </p>
              <p className="text-xs text-medium-gray tracking-wide uppercase mb-2">
                {t('productCard.priceLabel')}
              </p>
              <p className="text-[10px] text-medium-gray tracking-wide">
                {t('productCard.shipping')}
              </p>
            </div>
          </div>

          <div className="space-y-8 mb-12">
            <div>
              <h3 className="text-xs font-light text-dark-gray mb-3 uppercase tracking-wider">
                {t('productCard.whatItIs')}
              </h3>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                {t('productCard.whatItIsText')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-light text-dark-gray mb-3 uppercase tracking-wider">
                {t('productCard.whatItDoes')}
              </h3>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                {t('productCard.whatItDoesText')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-light text-dark-gray mb-3 uppercase tracking-wider">
                {t('productCard.includes')}
              </h3>
              <ul className="space-y-2">
                <li className="text-sm text-medium-gray tracking-wide">• Cream Base</li>
                <li className="text-sm text-medium-gray tracking-wide">• Hydra Collagen Booster</li>
                <li className="text-sm text-medium-gray tracking-wide">• Energy & Glow Booster</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-light text-dark-gray mb-3 uppercase tracking-wider">
                {t('productCard.texture')}
              </h3>
              <p className="text-sm text-medium-gray leading-relaxed mb-2 tracking-wide">
                {t('productCard.textureCream')}
              </p>
              <p className="text-sm text-medium-gray leading-relaxed mb-2 tracking-wide">
                {t('productCard.textureBoosters')}
              </p>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                {t('productCard.textureMixed')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-light text-dark-gray mb-3 uppercase tracking-wider">
                {t('productCard.suitableFor')}
              </h3>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                {t('productCard.suitableForText')}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-dark-gray text-white px-10 py-4 text-xs font-light tracking-wider uppercase hover:opacity-90 transition-all duration-300 hover:scale-[1.01]"
            >
              {t('productCard.addToCart')}
            </button>
            
            {/* Garanties rapides */}
            <div className="flex items-center justify-center gap-6 text-[10px] text-medium-gray tracking-wide">
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{t('productCard.returnPolicy')}</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>{t('productCard.freeShipping')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

