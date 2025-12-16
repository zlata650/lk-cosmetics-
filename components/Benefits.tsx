'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState } from 'react'

export default function Benefits() {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  const benefits = t('benefits.items').split(',').map(item => item.trim())

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('benefits')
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
      id="benefits"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className="max-w-3xl">
        <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-12 tracking-tight">
          {t('benefits.title')}
        </h2>
        <ul className="space-y-5">
          {benefits.map((benefit, index) => (
            <li 
              key={index} 
              className={`flex items-start gap-4 transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-4'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="text-dark-gray mt-0.5 text-xs">•</span>
              <span className="text-sm text-medium-gray leading-relaxed tracking-wide">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

