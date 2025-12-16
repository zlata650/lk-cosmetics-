'use client'

import { useState, FormEvent } from 'react'
import { useCart } from '@/context/CartContext'
import { useTranslation } from '@/hooks/useTranslation'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const { t } = useTranslation()
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    postalCode: '',
    deliveryMethod: '',
    paymentMethod: '',
    agreeToTerms: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formData.agreeToTerms) {
      alert(t('checkout.agreeTerms') + ' ' + t('checkout.terms') + ' ' + t('checkout.and') + ' ' + t('checkout.privacy'))
      return
    }

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    clearCart()
    router.push('/thank-you')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData((prev) => ({ ...prev, [name]: checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-light text-dark-gray mb-4">{t('checkout.emptyCart')}</h1>
        <Link href="/" className="text-bronze hover:underline">
          {t('checkout.backToHome')}
        </Link>
      </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-light text-dark-gray mb-12">
          {t('checkout.title')}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h2 className="text-xl font-light text-dark-gray mb-6">{t('checkout.contactInfo')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm text-medium-gray mb-2">
                      {t('checkout.firstName')} *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm text-medium-gray mb-2">
                      {t('checkout.lastName')} *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="email" className="block text-sm text-medium-gray mb-2">
                    {t('checkout.email')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                  />
                </div>
                <div className="mt-4">
                  <label htmlFor="phone" className="block text-sm text-medium-gray mb-2">
                    {t('checkout.phone')} *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-xl font-light text-dark-gray mb-6">{t('checkout.deliveryAddress')}</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="country" className="block text-sm text-medium-gray mb-2">
                      {t('checkout.country')} *
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm text-medium-gray mb-2">
                        {t('checkout.city')} *
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="postalCode" className="block text-sm text-medium-gray mb-2">
                        {t('checkout.postalCode')} *
                      </label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        required
                        value={formData.postalCode}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm text-medium-gray mb-2">
                      {t('checkout.address')} *
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-light text-dark-gray mb-6">{t('checkout.deliveryMethod')}</h2>
                <select
                  id="deliveryMethod"
                  name="deliveryMethod"
                  required
                  value={formData.deliveryMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                >
                  <option value="">{t('checkout.selectDelivery')}</option>
                  <option value="standard">{t('checkout.standardDelivery')}</option>
                  <option value="express">{t('checkout.expressDelivery')}</option>
                  <option value="pickup">{t('checkout.pickup')}</option>
                </select>
              </div>

              <div>
                <h2 className="text-xl font-light text-dark-gray mb-6">{t('checkout.paymentMethod')}</h2>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  required
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-beige bg-cream text-dark-gray focus:outline-none focus:border-bronze transition-colors"
                >
                  <option value="">{t('checkout.selectPayment')}</option>
                  <option value="card">{t('checkout.card')}</option>
                  <option value="paypal">{t('checkout.paypal')}</option>
                  <option value="bank">{t('checkout.bank')}</option>
                </select>
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 border-beige text-bronze focus:ring-bronze"
                  />
                  <span className="text-sm text-medium-gray">
                    {t('checkout.agreeTerms')}{' '}
                    <Link href="/terms" className="text-bronze hover:underline">
                      {t('checkout.terms')}
                    </Link>{' '}
                    {t('checkout.and')}{' '}
                    <Link href="/privacy" className="text-bronze hover:underline">
                      {t('checkout.privacy')}
                    </Link>{' '}
                    *
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-dark-gray text-cream px-8 py-4 text-sm font-light tracking-wider hover:bg-medium-gray transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t('checkout.processing') : t('checkout.submit')}
              </button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-off-white p-6 border border-beige/30">
              <h2 className="text-xl font-light text-dark-gray mb-6">{t('checkout.yourOrder')}</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-medium-gray">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-dark-gray">{(item.price * item.quantity).toFixed(2)} €</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-beige/30 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-base text-dark-gray">{t('checkout.total')}</span>
                  <span className="text-xl font-light text-dark-gray">{totalPrice.toFixed(2)} €</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

