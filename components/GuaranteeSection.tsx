'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState } from 'react'

export default function GuaranteeSection() {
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

    const element = document.getElementById('guarantee-section')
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
      id="guarantee-section"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className={`max-w-4xl mx-auto transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
              {t('guarantee.badge')}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-4 tracking-tight">
            {t('guarantee.title')}
          </h2>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide max-w-2xl mx-auto">
            {t('guarantee.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-light-gray">
              <svg className="w-8 h-8 text-dark-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-sm font-light text-dark-gray mb-2 tracking-wide uppercase">
              {t('guarantee.items.return.title')}
            </h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('guarantee.items.return.text')}
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-light-gray">
              <svg className="w-8 h-8 text-dark-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-sm font-light text-dark-gray mb-2 tracking-wide uppercase">
              {t('guarantee.items.shipping.title')}
            </h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('guarantee.items.shipping.text')}
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-light-gray">
              <svg className="w-8 h-8 text-dark-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-sm font-light text-dark-gray mb-2 tracking-wide uppercase">
              {t('guarantee.items.safety.title')}
            </h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('guarantee.items.safety.text')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

