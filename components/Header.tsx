'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useLanguage } from '@/context/LanguageContext'
import { useTranslation } from '@/hooks/useTranslation'
import { useState } from 'react'
import CartModal from './CartModal'

export default function Header() {
  const { totalItems } = useCart()
  const { language, setLanguage } = useLanguage()
  const { t } = useTranslation()
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-light-gray transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link 
              href="/" 
              className="text-xl md:text-2xl font-light tracking-[0.15em] text-dark-gray hover:opacity-70 transition-all duration-300"
            >
              LK
            </Link>
            
            <nav className="hidden md:flex items-center gap-12">
              <Link 
                href="#product" 
                className="text-xs text-medium-gray hover:text-dark-gray transition-all duration-300 tracking-wider uppercase relative group"
              >
                {t('header.product')}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-dark-gray transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link 
                href="#cream-mixer" 
                className="text-xs text-medium-gray hover:text-dark-gray transition-all duration-300 tracking-wider uppercase relative group"
              >
                {t('header.mixer')}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-dark-gray transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link 
                href="#about" 
                className="text-xs text-medium-gray hover:text-dark-gray transition-all duration-300 tracking-wider uppercase relative group"
              >
                {t('header.about')}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-dark-gray transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link 
                href="#faq" 
                className="text-xs text-medium-gray hover:text-dark-gray transition-all duration-300 tracking-wider uppercase relative group"
              >
                {t('header.faq')}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-dark-gray transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              {/* Language Selector */}
              <div className="flex items-center gap-2 border-r border-light-gray pr-4">
                <button
                  onClick={() => setLanguage('ru')}
                  className={`text-xs tracking-wide uppercase transition-all duration-300 ${
                    language === 'ru' 
                      ? 'text-dark-gray font-medium' 
                      : 'text-medium-gray hover:text-dark-gray'
                  }`}
                >
                  RU
                </button>
                <span className="text-light-gray">/</span>
                <button
                  onClick={() => setLanguage('fr')}
                  className={`text-xs tracking-wide uppercase transition-all duration-300 ${
                    language === 'fr' 
                      ? 'text-dark-gray font-medium' 
                      : 'text-medium-gray hover:text-dark-gray'
                  }`}
                >
                  FR
                </button>
                <span className="text-light-gray">/</span>
                <button
                  onClick={() => setLanguage('en')}
                  className={`text-xs tracking-wide uppercase transition-all duration-300 ${
                    language === 'en' 
                      ? 'text-dark-gray font-medium' 
                      : 'text-medium-gray hover:text-dark-gray'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-dark-gray hover:opacity-70 transition-all duration-300 group"
                aria-label={t('header.cart')}
              >
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-dark-gray text-white text-[10px] font-light rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
              </button>
            </div>
          </div>
        </div>
      </header>
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}

