import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { translations } from '@/lib/i18n'

type Language = 'en' | 'id'
type TranslationKey = keyof typeof translations.en

interface LanguageState {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: TranslationKey, params?: Record<string, string | number>) => string
}

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set, get) => ({
            language: 'en',

            setLanguage: (lang: Language) => {
                set({ language: lang })
            },

            t: (key: TranslationKey, params?: Record<string, string | number>) => {
                const { language } = get()
                let text: string = translations[language][key] || translations.en[key] || key

                if (params) {
                    Object.entries(params).forEach(([k, v]) => {
                        text = text.replace(`{${k}}`, String(v))
                    })
                }

                return text
            }
        }),
        {
            name: 'jacobi-language',
            partialize: (state) => ({ language: state.language })
        }
    )
)
