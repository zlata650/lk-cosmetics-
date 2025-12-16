'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useEffect, useState } from 'react'

interface Testimonial {
  text: string
  author: string
  location?: string
}

interface TestimonialsProps {
  testimonials?: Testimonial[]
  className?: string
}

export default function Testimonials({
  testimonials,
  className = ''
}: TestimonialsProps) {
  const { t } = useTranslation()

  const defaultTestimonials: Testimonial[] = [
    {
      text: t('testimonials.items.item1.text'),
      author: t('testimonials.items.item1.author'),
      location: t('testimonials.items.item1.location')
    },
    {
      text: t('testimonials.items.item2.text'),
      author: t('testimonials.items.item2.author'),
      location: t('testimonials.items.item2.location')
    },
    {
      text: t('testimonials.items.item3.text'),
      author: t('testimonials.items.item3.author'),
      location: t('testimonials.items.item3.location')
    },
    {
      text: t('testimonials.items.item4.text'),
      author: t('testimonials.items.item4.author'),
      location: t('testimonials.items.item4.location')
    },
    {
      text: t('testimonials.items.item5.text'),
      author: t('testimonials.items.item5.author'),
      location: t('testimonials.items.item5.location')
    }
  ]

  const activeTestimonials = testimonials || defaultTestimonials
  const [currentIndex, setCurrentIndex] = useState(0)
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

    const element = document.getElementById('testimonials')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeTestimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [activeTestimonials.length])

  return (
    <section 
      id="testimonials"
      className={`max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray ${className}`}
    >
      <div className="max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-2 tracking-tight">
              {t('testimonials.title')}
            </h2>
            <p className="text-xs text-medium-gray tracking-wide uppercase">
              {t('testimonials.subtitle')}
            </p>
          </div>

          <div className="relative min-h-[200px]">
            {activeTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentIndex
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <blockquote className="text-center">
                  <p className="text-base md:text-lg text-medium-gray leading-relaxed mb-8 tracking-wide italic max-w-2xl mx-auto">
                    "{testimonial.text}"
                  </p>
                  <footer className="text-sm text-dark-gray tracking-wide">
                    <cite className="not-italic font-light">
                      {testimonial.author}
                      {testimonial.location && (
                        <span className="text-medium-gray">, {testimonial.location}</span>
                      )}
                    </cite>
                  </footer>
                </blockquote>
              </div>
            ))}
          </div>

          {/* Indicateurs */}
          <div className="flex justify-center gap-2 mt-8">
            {activeTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1 transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-dark-gray'
                    : 'w-1 bg-light-gray hover:bg-medium-gray'
                }`}
                aria-label={`Aller au témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

