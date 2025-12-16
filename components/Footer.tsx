'use client'

import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

export default function Footer() {
  const { t } = useTranslation()
  
  return (
    <footer className="bg-cream border-t border-light-gray mt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-sm font-light text-dark-gray mb-4 tracking-wider uppercase">{t('footer.brand')}</h3>
            <p className="text-xs text-medium-gray leading-relaxed tracking-wide">
              {t('footer.brandDescription')}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-light text-dark-gray mb-4 tracking-wider uppercase">{t('footer.contacts')}</h3>
            <p className="text-xs text-medium-gray mb-2 tracking-wide">{t('footer.email')}</p>
          </div>
          <div>
            <h3 className="text-sm font-light text-dark-gray mb-4 tracking-wider uppercase">{t('footer.information')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-xs text-medium-gray hover:text-dark-gray transition-colors tracking-wide">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-xs text-medium-gray hover:text-dark-gray transition-colors tracking-wide">
                  {t('footer.privacy')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-light-gray pt-8 text-center">
          <p className="text-xs text-medium-gray tracking-wide">
            © {new Date().getFullYear()} {t('footer.brand')}. {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}

