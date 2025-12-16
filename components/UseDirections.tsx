'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Step {
  number: number
  title: string
  description: string
  image?: string
}

export default function UseDirections() {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  const steps: Step[] = [
    {
      number: 1,
      title: t('useDirections.steps.step1.title'),
      description: t('useDirections.steps.step1.description'),
      image: '/images/steps/step-1-cream-base.jpg'
    },
    {
      number: 2,
      title: t('useDirections.steps.step2.title'),
      description: t('useDirections.steps.step2.description'),
      image: '/images/steps/step-2-add-boosters.jpg'
    },
    {
      number: 3,
      title: t('useDirections.steps.step3.title'),
      description: t('useDirections.steps.step3.description'),
      image: '/images/steps/step-3-mix.jpg'
    },
    {
      number: 4,
      title: t('useDirections.steps.step4.title'),
      description: t('useDirections.steps.step4.description'),
      image: '/images/steps/step-4-apply.jpg'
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

    const element = document.getElementById('use-directions')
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
      id="use-directions"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="mb-12">
          <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-4 tracking-tight">
            {t('useDirections.title')}
          </h2>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide max-w-2xl">
            {t('useDirections.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-4">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 flex items-center justify-center border border-dark-gray text-dark-gray font-light text-sm">
                    {step.number}
                  </div>
                  <h3 className="text-base font-light text-dark-gray tracking-wide">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-medium-gray leading-relaxed tracking-wide ml-14">
                  {step.description}
                </p>
              </div>
              
              {step.image && (
                <div className="relative w-full aspect-[4/3] bg-off-white overflow-hidden ml-14">
                  <Image
                    src={step.image}
                    alt={`Étape ${step.number}: ${step.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-light-gray pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-light text-dark-gray mb-2 uppercase tracking-wider">
                {t('useDirections.frequency.title')}
              </h4>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                {t('useDirections.frequency.text')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-light text-dark-gray mb-2 uppercase tracking-wider">
                {t('useDirections.duration.title')}
              </h4>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                {t('useDirections.duration.text')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

