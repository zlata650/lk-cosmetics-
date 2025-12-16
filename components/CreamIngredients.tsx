'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Ingredient {
  name: string
  description: string
  image?: string
  percentage?: string
}

interface CreamIngredientsProps {
  creamBaseImage?: string
  ingredients?: Ingredient[]
}

const defaultIngredients: Ingredient[] = [
  {
    name: 'Гиалуроновая кислота',
    description: 'Глубокое увлажнение и удержание влаги в коже',
    percentage: '2%'
  },
  {
    name: 'Церамиды',
    description: 'Восстановление защитного барьера кожи',
    percentage: '3%'
  },
  {
    name: 'Пептиды',
    description: 'Стимуляция выработки коллагена',
    percentage: '1%'
  },
  {
    name: 'Ниацинамид',
    description: 'Улучшение тона и текстуры кожи',
    percentage: '5%'
  },
  {
    name: 'Масло жожоба',
    description: 'Питание и смягчение без комедогенности',
    percentage: '8%'
  }
]

export default function CreamIngredients({ 
  creamBaseImage = '/images/cream-base/cream-base.jpg',
  ingredients
}: CreamIngredientsProps) {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)

  // Ingrédients par défaut avec traductions
  const defaultIngredientsTranslated: Ingredient[] = [
    {
      name: 'Hyaluronic Acid',
      description: t('creamIngredients.ingredient1.description'),
      percentage: '2%'
    },
    {
      name: 'Ceramides',
      description: t('creamIngredients.ingredient2.description'),
      percentage: '3%'
    },
    {
      name: 'Peptides',
      description: t('creamIngredients.ingredient3.description'),
      percentage: '1%'
    },
    {
      name: 'Niacinamide',
      description: t('creamIngredients.ingredient4.description'),
      percentage: '5%'
    },
    {
      name: 'Jojoba Oil',
      description: t('creamIngredients.ingredient5.description'),
      percentage: '8%'
    }
  ]

  const activeIngredients = ingredients || defaultIngredientsTranslated

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('cream-ingredients')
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
      id="cream-ingredients"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray"
    >
      <div className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="mb-12">
          <div className="inline-block mb-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
              {t('creamIngredients.badge')}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-4 tracking-tight">
            {t('creamIngredients.title')}
          </h2>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide max-w-2xl">
            {t('creamIngredients.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Image du cream base */}
          <div>
            <div className="relative w-full aspect-[4/3] bg-off-white overflow-hidden mb-6">
              <Image
                src={creamBaseImage}
                alt={t('creamIngredients.creamBase')}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-light text-dark-gray mb-2 tracking-tight">
                {t('creamIngredients.creamBase')}
              </h3>
              <p className="text-xs text-medium-gray tracking-wide">
                {t('creamIngredients.creamBaseLabel')}
              </p>
            </div>
          </div>

          {/* Liste des ingrédients */}
          <div>
            <h3 className="text-lg font-light text-dark-gray mb-6 tracking-tight">
              {t('creamIngredients.keyIngredients')}
            </h3>
            <div className="space-y-6">
              {activeIngredients.map((ingredient, index) => (
                <div 
                  key={index}
                  className={`transition-all duration-700 ${
                    isVisible 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h4 className="text-sm font-light text-dark-gray tracking-wide">
                      {ingredient.name}
                    </h4>
                    {ingredient.percentage && (
                      <span className="text-xs text-medium-gray tracking-wide">
                        {ingredient.percentage}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
                    {ingredient.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

