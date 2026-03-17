import { createContext, useContext, useState } from "react"
import { ru } from "@/i18n/ru"
import { en } from "@/i18n/en"

type Locale = "ru" | "en"
type Translations = typeof ru

const translations: Record<Locale, Translations> = { ru, en }

const LanguageContext = createContext<{
  locale: Locale
  setLocale: (l: Locale) => void
  t: Translations
}>({
  locale: "ru",
  setLocale: () => null,
  t: ru,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(
    () => (localStorage.getItem("crm-lang") as Locale) || "ru"
  )

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale: (l) => {
          localStorage.setItem("crm-lang", l)
          setLocale(l)
        },
        t: translations[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
