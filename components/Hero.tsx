'use client'

import { useCart } from '@/context/CartContext'
import { useRef } from 'react'
import ProductImage from './ProductImage'

const PRODUCT = {
  id: 'lk-adaptive-system',
  name: 'LK-cosmetics Adaptive System',
  price: 159,
}

export default function Hero() {
  const { addToCart } = useCart()
  const productSectionRef = useRef<HTMLDivElement>(null)

  const handleAddToCart = () => {
    addToCart(PRODUCT)
  }

  const scrollToProduct = () => {
    productSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 lg:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="order-2 lg:order-1">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-dark-gray mb-8 leading-[1.2] tracking-tight">
              Adaptive System
            </h1>
            <div className="space-y-6 mb-12">
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                Система адаптивного ухода для кожи.
              </p>
              <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
                Персонализированная формула, которую вы создаёте сами.
              </p>
            </div>
            <div className="mb-12">
              <p className="text-lg font-light text-dark-gray tracking-wide">
                159 €
              </p>
              <p className="text-xs text-medium-gray mt-1 tracking-wide uppercase">
                полный набор
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              className="bg-dark-gray text-white px-10 py-3 text-xs font-light tracking-wider uppercase hover:opacity-80 transition-opacity"
            >
              Добавить в корзину
            </button>
            <button
              onClick={scrollToProduct}
              className="border border-dark-gray text-dark-gray px-10 py-3 text-xs font-light tracking-wider uppercase hover:bg-dark-gray hover:text-white transition-colors"
            >
              Подробнее
            </button>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <ProductImage />
        </div>
      </div>
      <div ref={productSectionRef} className="mt-32" />
    </section>
  )
}

