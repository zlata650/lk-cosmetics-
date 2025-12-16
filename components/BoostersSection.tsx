'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Booster {
  name: string
  description: string
  image: string
  benefits: string[]
}

interface BoostersSectionProps {
  boosters?: Booster[]
}

export default function BoostersSection({ boosters }: BoostersSectionProps) {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)
  const [selectedBooster, setSelectedBooster] = useState(0)

  const defaultBoosters: Booster[] = [
    {
      name: t('boosters.hydraCollagen.name'),
      description: t('boosters.hydraCollagen.description'),
      image: '/images/boosters/hydra-collagen.jpg',
      benefits: [
        t('boosters.hydraCollagen.benefits.item1'),
        t('boosters.hydraCollagen.benefits.item2'),
        t('boosters.hydraCollagen.benefits.item3')
      ]
    },
    {
      name: t('boosters.energyGlow.name'),
      description: t('boosters.energyGlow.description'),
      image: '/images/boosters/energy-glow.jpg',
      benefits: [
        t('boosters.energyGlow.benefits.item1'),
        t('boosters.energyGlow.benefits.item2'),
        t('boosters.energyGlow.benefits.item3')
      ]
    }
  ]

  const activeBoosters = boosters || defaultBoosters

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('boosters-section')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return (
    <section 
      id="boosters-section"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="mb-12">
          <div className="inline-block mb-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
              {t('boosters.badge')}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-4 tracking-tight">
            {t('boosters.title')}
          </h2>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide max-w-2xl">
            {t('boosters.description')}
          </p>
        </div>

        {/* Sélecteur de boosters */}
        <div className="flex gap-4 mb-8 border-b border-light-gray">
          {activeBoosters.map((booster, index) => (
            <button
              key={index}
              onClick={() => setSelectedBooster(index)}
              className={`pb-4 px-2 text-sm font-light tracking-wide uppercase transition-all duration-300 relative ${
                selectedBooster === index
                  ? 'text-dark-gray'
                  : 'text-medium-gray hover:text-dark-gray'
              }`}
            >
              {booster.name}
              {selectedBooster === index && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-dark-gray" />
              )}
            </button>
          ))}
        </div>

        {/* Contenu du booster sélectionné */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative w-full aspect-[4/3] bg-off-white overflow-hidden">
              <Image
                src={activeBoosters[selectedBooster].image}
                alt={activeBoosters[selectedBooster].name}
                fill
                className="object-cover transition-opacity duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
                onError={(e) => {
                  // Fallback si l'image n'existe pas
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-light text-dark-gray mb-4 tracking-tight">
                {activeBoosters[selectedBooster].name}
              </h3>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide mb-6">
                {activeBoosters[selectedBooster].description}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-light text-dark-gray mb-4 uppercase tracking-wider">
                {selectedBooster === 0 
                  ? t('boosters.hydraCollagen.benefits.title')
                  : t('boosters.energyGlow.benefits.title')
                }:
              </h4>
              <ul className="space-y-3">
                {activeBoosters[selectedBooster].benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-dark-gray mt-0.5 text-xs">•</span>
                    <span className="text-sm text-medium-gray leading-relaxed tracking-wide">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

