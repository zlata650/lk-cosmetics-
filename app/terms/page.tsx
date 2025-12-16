'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function TermsPage() {
  const { t } = useTranslation()
  
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <h1 className="text-3xl md:text-4xl font-light text-dark-gray mb-8">
        {t('terms.title')}
      </h1>
      <div className="prose prose-sm max-w-none text-medium-gray leading-relaxed space-y-4">
        <p>
          {t('terms.intro1')}
        </p>
        <p>
          {t('terms.intro2')}
        </p>
        <h2 className="text-xl font-light text-dark-gray mt-8 mb-4">{t('terms.orders')}</h2>
        <p>
          {t('terms.ordersText')}
        </p>
        <h2 className="text-xl font-light text-dark-gray mt-8 mb-4">{t('terms.delivery')}</h2>
        <p>
          {t('terms.deliveryText')}
        </p>
        <div className="mt-12">
          <Link href="/" className="text-bronze hover:underline">
            {t('terms.backToHome')}
          </Link>
        </div>
      </div>
    </div>
  )
}

