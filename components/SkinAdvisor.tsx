'use client'

import { useState } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

type SkinFeeling =
  | 'dry_tight'
  | 'dull_tired'
  | 'oily_shiny'
  | 'normal_comfortable'
  | 'sensitive_irritated'

interface Recommendation {
  baseAmount: string
  hydraDrops: number
  energyDrops: number
}

function getSingleRecommendation(feeling: SkinFeeling): Recommendation {
  switch (feeling) {
    case 'dry_tight':
      return {
        baseAmount: '3',
        hydraDrops: 3,
        energyDrops: 1
      }
    case 'dull_tired':
      return {
        baseAmount: '2',
        hydraDrops: 1,
        energyDrops: 3
      }
    case 'oily_shiny':
      return {
        baseAmount: '2',
        hydraDrops: 1,
        energyDrops: 2
      }
    case 'sensitive_irritated':
      return {
        baseAmount: '2',
        hydraDrops: 2,
        energyDrops: 0
      }
    case 'normal_comfortable':
    default:
      return {
        baseAmount: '2',
        hydraDrops: 2,
        energyDrops: 2
      }
  }
}

function getCombinedRecommendation(feelings: SkinFeeling[]): Recommendation {
  if (feelings.length === 0) {
    return getSingleRecommendation('normal_comfortable')
  }

  if (feelings.length === 1) {
    return getSingleRecommendation(feelings[0])
  }

  let totalBase = 0
  let totalHydra = 0
  let totalEnergy = 0

  feelings.forEach((f) => {
    const rec = getSingleRecommendation(f)
    totalBase += parseInt(rec.baseAmount, 10)
    totalHydra += rec.hydraDrops
    totalEnergy += rec.energyDrops
  })

  const n = feelings.length
  const avgBase = Math.max(1, Math.round(totalBase / n))
  const avgHydra = Math.max(0, Math.round(totalHydra / n))
  const avgEnergy = Math.max(0, Math.round(totalEnergy / n))

  return {
    baseAmount: String(avgBase),
    hydraDrops: avgHydra,
    energyDrops: avgEnergy
  }
}

export default function SkinAdvisor() {
  const { t } = useTranslation()
  const [selectedFeelings, setSelectedFeelings] = useState<SkinFeeling[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleSelect = (value: SkinFeeling) => {
    setShowResult(false)
    setSelectedFeelings((prev) => {
      const already = prev.includes(value)
      if (already) {
        return prev.filter((f) => f !== value)
      }
      // Limiter à 3 états pour rester simple
      if (prev.length >= 3) {
        return [...prev.slice(1), value]
      }
      return [...prev, value]
    })
  }

  const handleCalculate = () => {
    if (selectedFeelings.length === 0) return
    setShowResult(true)
  }

  const recommendation =
    selectedFeelings.length > 0 ? getCombinedRecommendation(selectedFeelings) : null

  return (
    <section id="skin-advisor" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-light-gray bg-cream">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 text-center">
          <div className="inline-block mb-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-medium-gray border-b border-light-gray pb-2">
              {t('skinAdvisor.badge')}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light text-dark-gray mb-4 tracking-tight">
            {t('skinAdvisor.title')}
          </h2>
          <p className="text-sm text-medium-gray leading-relaxed tracking-wide">
            {t('skinAdvisor.subtitle')}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-light text-dark-gray mb-4 uppercase tracking-wider">
              {t('skinAdvisor.questionToday')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  'dry_tight',
                  'dull_tired',
                  'oily_shiny',
                  'normal_comfortable',
                  'sensitive_irritated'
                ] satisfies SkinFeeling[]
              ).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleSelect(value)}
                  className={`text-left border px-4 py-3 text-xs tracking-wide transition-all duration-200 ${
                    selectedFeelings.includes(value)
                      ? 'border-dark-gray bg-dark-gray text-cream'
                      : 'border-light-gray hover:border-dark-gray hover:bg-off-white'
                  }`}
                >
                  {t(`skinAdvisor.options.${value}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-light-gray flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-medium-gray tracking-wide">
              {t('skinAdvisor.hint')}
            </p>
            <button
              type="button"
              onClick={handleCalculate}
              disabled={selectedFeelings.length === 0}
              className="inline-flex items-center justify-center px-6 py-2 text-[11px] font-light tracking-[0.16em] uppercase border border-dark-gray text-dark-gray hover:bg-dark-gray hover:text-cream transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t('skinAdvisor.cta')}
            </button>
          </div>

          {showResult && recommendation && (
            <div className="mt-6 border border-light-gray bg-off-white px-5 py-4 text-sm text-dark-gray space-y-3">
              <p className="font-light tracking-wide">
                {t('skinAdvisor.resultTitle')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs tracking-wide">
                <div>
                  <p className="uppercase text-medium-gray mb-1">
                    {t('skinAdvisor.result.base')}
                  </p>
                  <p className="text-dark-gray">
                    {t('skinAdvisor.result.baseAmount', {
                      amount: recommendation.baseAmount
                    })}
                  </p>
                </div>
                <div>
                  <p className="uppercase text-medium-gray mb-1">
                    {t('skinAdvisor.result.hydra')}
                  </p>
                  <p className="text-dark-gray">
                    {t('skinAdvisor.result.drops', {
                      count: String(recommendation.hydraDrops)
                    })}
                  </p>
                </div>
                <div>
                  <p className="uppercase text-medium-gray mb-1">
                    {t('skinAdvisor.result.energy')}
                  </p>
                  <p className="text-dark-gray">
                    {t('skinAdvisor.result.drops', {
                      count: String(recommendation.energyDrops)
                    })}
                  </p>
                </div>
              </div>

              {selectedFeelings.length > 0 && (
                <div className="text-xs text-medium-gray tracking-wide space-y-1">
                  {selectedFeelings.map((f) => (
                    <p key={f}>{t(`skinAdvisor.notes.${f}`)}</p>
                  ))}
                </div>
              )}

              <p className="text-[11px] text-medium-gray tracking-wide">
                {t('skinAdvisor.disclaimer')}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}


