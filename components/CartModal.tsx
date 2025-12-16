'use client'

import { useCart } from '@/context/CartContext'
import { useTranslation } from '@/hooks/useTranslation'
import Link from 'next/link'

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart()
  const { t } = useTranslation()

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-cream w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4 border border-light-gray"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-light text-dark-gray tracking-tight">{t('cart.title')}</h2>
            <button
              onClick={onClose}
              className="text-dark-gray hover:opacity-70 transition-opacity"
              aria-label={t('cart.close')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-medium-gray mb-4 tracking-wide">{t('cart.empty')}</p>
              <button
                onClick={onClose}
                className="text-xs text-dark-gray hover:opacity-70 transition-opacity tracking-wider uppercase"
              >
                {t('cart.continueShopping')}
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-6 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 border-b border-light-gray pb-6">
                    <div className="w-20 h-20 bg-off-white border border-light-gray flex-shrink-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-light-gray border border-light-gray"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-light text-dark-gray mb-1 tracking-wide">{item.name}</h3>
                      <p className="text-xs text-medium-gray tracking-wide">{item.price} €</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border border-light-gray text-dark-gray hover:opacity-70 transition-opacity"
                          aria-label={t('cart.decrease')}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-8 text-center text-sm text-dark-gray">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border border-light-gray text-dark-gray hover:opacity-70 transition-opacity"
                          aria-label={t('cart.increase')}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                      <div className="w-24 text-right">
                        <p className="text-sm text-dark-gray font-light">{(item.price * item.quantity).toFixed(2)} €</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-4 text-medium-gray hover:text-dark-gray transition-colors"
                        aria-label={t('cart.remove')}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-light-gray pt-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-dark-gray tracking-wide uppercase">{t('cart.total')}</span>
                  <span className="text-lg font-light text-dark-gray">{totalPrice.toFixed(2)} €</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={onClose}
                className="block w-full bg-dark-gray text-white py-3 text-center text-xs font-light tracking-wider uppercase hover:opacity-80 transition-opacity"
              >
                {t('cart.checkout')}
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

