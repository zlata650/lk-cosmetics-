'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState } from 'react'

interface TrustBadge {
  short: string
  title: string
  description: string
}

export default function TrustBadges() {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  const badges: TrustBadge[] = [
    {
      short: 'HA',
      title: t('trustBadges.items.hypoallergenic.title'),
      description: t('trustBadges.items.hypoallergenic.description')
    },
    {
      short: 'NAT',
      title: t('trustBadges.items.natural.title'),
      description: t('trustBadges.items.natural.description')
    },
    {
      short: 'KR',
      title: t('trustBadges.items.madeInKorea.title'),
      description: t('trustBadges.items.madeInKorea.description')
    },
    {
      short: 'SCI',
      title: t('trustBadges.items.science.title'),
      description: t('trustBadges.items.science.description')
    },
    {
      short: 'ECO',
      title: t('trustBadges.items.eco.title'),
      description: t('trustBadges.items.eco.description')
    },
    {
      short: 'GUA',
      title: t('trustBadges.items.guarantee.title'),
      description: t('trustBadges.items.guarantee.description')
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('trust-badges')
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
      id="trust-badges"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 md:py-24 border-t border-light-gray bg-off-white"
    >
      <div className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="text-center mb-14">
          <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-3 tracking-tight">
            {t('trustBadges.title')}
          </h2>
          <p className="text-[11px] text-medium-gray tracking-[0.18em] uppercase">
            {t('trustBadges.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="h-full flex flex-col items-stretch">
                <div className="mb-4 flex items-center justify-center">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-dark-gray/15 bg-cream flex items-center justify-center shadow-sm">
                    <span className="text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-dark-gray">
                      {badge.short}
                    </span>
                  </div>
                </div>
                <div className="h-full px-4 py-5 border border-light-gray bg-white/70 hover:bg-white transition-all duration-300 rounded-lg shadow-[0_6px_18px_rgba(0,0,0,0.04)] hover:-translate-y-0.5">
                  <h3 className="text-[11px] font-light text-dark-gray mb-2 tracking-[0.16em] uppercase">
                    {badge.title}
                  </h3>
                  <p className="text-[11px] text-medium-gray leading-relaxed tracking-wide">
                    {badge.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

