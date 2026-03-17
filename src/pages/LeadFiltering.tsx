import { useLanguage } from "@/contexts/LanguageContext"

export function LeadFiltering() {
  const { t } = useLanguage()

  return (
    <h1 className="text-2xl font-semibold text-foreground">{t.filtering.title}</h1>
  )
}
