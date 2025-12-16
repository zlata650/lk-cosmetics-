'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function PrivacyPage() {
  const { t } = useTranslation()
  
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <h1 className="text-3xl md:text-4xl font-light text-dark-gray mb-8">
        {t('privacy.title')}
      </h1>
      <div className="prose prose-sm max-w-none text-medium-gray leading-relaxed space-y-4">
        <p>
          {t('privacy.intro')}
        </p>
        <h2 className="text-xl font-light text-dark-gray mt-8 mb-4">{t('privacy.collection')}</h2>
        <p>
          {t('privacy.collectionText')}
        </p>
        <h2 className="text-xl font-light text-dark-gray mt-8 mb-4">{t('privacy.usage')}</h2>
        <p>
          {t('privacy.usageText')}
        </p>
        <h2 className="text-xl font-light text-dark-gray mt-8 mb-4">{t('privacy.protection')}</h2>
        <p>
          {t('privacy.protectionText')}
        </p>
        <div className="mt-12">
          <Link href="/" className="text-bronze hover:underline">
            {t('privacy.backToHome')}
          </Link>
        </div>
      </div>
    </div>
  )
}

