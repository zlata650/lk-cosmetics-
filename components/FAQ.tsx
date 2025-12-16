'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQ() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs: FAQItem[] = [
    {
      question: t('faq.items.item1.question'),
      answer: t('faq.items.item1.answer')
    },
    {
      question: t('faq.items.item2.question'),
      answer: t('faq.items.item2.answer')
    },
    {
      question: t('faq.items.item3.question'),
      answer: t('faq.items.item3.answer')
    },
    {
      question: t('faq.items.item4.question'),
      answer: t('faq.items.item4.answer')
    },
    {
      question: t('faq.items.item5.question'),
      answer: t('faq.items.item5.answer')
    },
    {
      question: t('faq.items.item6.question'),
      answer: t('faq.items.item6.answer')
    },
    {
      question: t('faq.items.item7.question'),
      answer: t('faq.items.item7.answer')
    }
  ]

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16 border-t border-light-gray">
      <div className="max-w-3xl">
        <h2 className="text-xl md:text-2xl font-light text-dark-gray mb-10 tracking-tight">
          {t('faq.title')}
        </h2>

        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-light-gray">
              <button
                onClick={() => toggle(index)}
                className="w-full text-left py-5 flex items-center justify-between group"
              >
                <span className="text-sm font-light text-dark-gray group-hover:opacity-70 transition-opacity tracking-wide">
                  {faq.question}
                </span>
                <svg
                  className={`w-4 h-4 text-dark-gray transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="pb-5">
                  <p className="text-sm text-medium-gray leading-relaxed tracking-wide">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

