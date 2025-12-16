'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState } from 'react'

export default function AboutBrand() {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('about')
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
      id="about" 
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className={`max-w-4xl mx-auto transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="mb-12">
          <div className="inline-block mb-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
              {t('aboutBrand.badge')}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-6 tracking-tight">
            {t('aboutBrand.title')}
          </h2>
        </div>

        <div className="space-y-6 mb-12">
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
            {t('aboutBrand.text1')}
          </p>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
            {t('aboutBrand.text2')}
          </p>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
            {t('aboutBrand.text3')}
          </p>
        </div>

        {/* Valeurs de la marque */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-light-gray">
          <div>
            <h3 className="text-sm font-light text-dark-gray mb-3 tracking-wide uppercase">
              {t('aboutBrand.values.science.title')}
            </h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('aboutBrand.values.science.text')}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-light text-dark-gray mb-3 tracking-wide uppercase">
              {t('aboutBrand.values.minimalism.title')}
            </h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('aboutBrand.values.minimalism.text')}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-light text-dark-gray mb-3 tracking-wide uppercase">
              {t('aboutBrand.values.transparency.title')}
            </h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('aboutBrand.values.transparency.text')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

