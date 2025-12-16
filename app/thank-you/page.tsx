'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function ThankYouPage() {
  const { t } = useTranslation()
  const [orderNumber, setOrderNumber] = useState<string>('')

  useEffect(() => {
    // Generate a random order number
    const number = 'LK-' + Math.random().toString(36).substring(2, 9).toUpperCase()
    setOrderNumber(number)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 md:py-32">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-light text-dark-gray mb-6">
          {t('thankYou.title')}
        </h1>
        {orderNumber && (
          <p className="text-lg text-medium-gray mb-8">
            {t('thankYou.orderNumber')} <span className="text-dark-gray font-light">{orderNumber}</span>
          </p>
        )}
        <p className="text-base text-medium-gray mb-12 leading-relaxed">
          {t('thankYou.confirmation')}
        </p>
        <Link
          href="/"
          className="inline-block bg-dark-gray text-cream px-8 py-4 text-sm font-light tracking-wider hover:bg-medium-gray transition-colors"
        >
          {t('thankYou.backToHome')}
        </Link>
      </div>
    </div>
  )
}

