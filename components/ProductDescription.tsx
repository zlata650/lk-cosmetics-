'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState } from 'react'

export default function ProductDescription() {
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

    const element = document.getElementById('product-description')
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
      id="product-description"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className="max-w-3xl">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-sm text-medium-gray leading-relaxed mb-6 tracking-wide">
            {t('productDescription.text1')}
          </p>
          <p className="text-sm text-medium-gray leading-relaxed mb-6 tracking-wide">
            {t('productDescription.text2')}
          </p>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
            {t('productDescription.text3')}
          </p>
        </div>
      </div>
    </section>
  )
}

