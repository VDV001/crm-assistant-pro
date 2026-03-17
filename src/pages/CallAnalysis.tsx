import { useLanguage } from "@/contexts/LanguageContext"

export function CallAnalysis() {
  const { t } = useLanguage()

  return (
    <h1 className="text-2xl font-semibold text-foreground">{t.calls.title}</h1>
  )
}
