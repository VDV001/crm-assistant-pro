import { useLanguage } from "@/contexts/LanguageContext"

export function ManagerPrompts() {
  const { t } = useLanguage()

  return (
    <h1 className="text-2xl font-semibold text-foreground">{t.prompts.title}</h1>
  )
}
