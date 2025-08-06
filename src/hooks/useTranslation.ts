import { useLanguage } from '@/context/language-context'
import { TranslationKey, translations } from '@/config/i18n'

export function useTranslation() {
  const { language } = useLanguage()
  
  const t = (key: TranslationKey): string => {
    return translations[language][key]
  }
  
  return { t }
}