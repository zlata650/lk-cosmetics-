 'use client'

import { useTranslation } from '@/hooks/useTranslation'
import LuxuryHero from '@/components/LuxuryHero'
import ProductCard from '@/components/ProductCard'
import ProductDescription from '@/components/ProductDescription'
import UseDirections from '@/components/UseDirections'
import ShortVideo from '@/components/ShortVideo'
import CreamIngredients from '@/components/CreamIngredients'
import SkinAdvisor from '@/components/SkinAdvisor'
import Benefits from '@/components/Benefits'
import TrustBadges from '@/components/TrustBadges'
import GuaranteeSection from '@/components/GuaranteeSection'
import Testimonials from '@/components/Testimonials'
import FullWidthImage from '@/components/FullWidthImage'
import FAQ from '@/components/FAQ'
import AboutBrand from '@/components/AboutBrand'

export default function Home() {
  const { t } = useTranslation()

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <LuxuryHero />

      {/* Carte produit avec détails (ancre #product) */}
      <ProductCard />

      {/* Assistant peau – questions + recommandation de combinaison de gouttes pour aujourd'hui */}
      <SkinAdvisor />

      {/* Description produit – научный текст под карточкой */}
      <ProductDescription />

      {/* Как использовать: текст + видео по смешиванию */}
      <UseDirections />
      <ShortVideo
        videoSrc="/videos/video3.mp4"
        sectionId="short-video-use"
        className="bg-off-white/60"
      />

      {/* Состав системы: Cream Base */}
      <CreamIngredients />

      {/* Что делает продукт */}
      <Benefits />

      {/* Доверие и гарантии */}
      <TrustBadges />
      <GuaranteeSection />

      {/* Социальное доказательство и визуальный результат */}
      <Testimonials />
      <FullWidthImage
        src="/images/product.jpg"
        alt={t('imageResults.alt')}
        caption={t('imageResults.caption')}
        priority={false}
      />

      {/* FAQ */}
      <FAQ />

      {/* О бренде */}
      <AboutBrand />
    </div>
  )
}

