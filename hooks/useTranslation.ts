import { useLanguage } from '@/context/LanguageContext'
import { getTranslation } from '@/lib/translations'

export function useTranslation() {
  const { language } = useLanguage()
  
  const t = (key: string, params?: Record<string, string>): string => {
    let translation = getTranslation(language, key)
    
    if (params) {
      Object.keys(params).forEach((paramKey) => {
        translation = translation.replace(
          new RegExp(`{{${paramKey}}}`, 'g'),
          params[paramKey]
        )
      })
    }
    
    return translation
  }
  
  return { t, language }
}







