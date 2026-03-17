import { useState } from "react"
import type { Lead, ChecklistItem, ProductCategory } from "@/types"
import { initialLeads } from "@/data/leads"
import { checklists } from "@/data/checklists"
import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Sparkles, Copy, Mail, Globe } from "lucide-react"

function createPreAnalyzedLeads(): Lead[] {
  return initialLeads.map((lead) => {
    if (lead.id === "1") {
      return { ...lead, status: "high_priority" as const, score: 92, category: "equipment" as ProductCategory }
    }
    if (lead.id === "3") {
      return { ...lead, status: "high_priority" as const, score: 78, category: "consultation" as ProductCategory }
    }
    if (lead.id === "4") {
      return { ...lead, status: "high_priority" as const, score: 95, category: "service" as ProductCategory }
    }
    if (lead.id === "8") {
      return { ...lead, status: "high_priority" as const, score: 88, category: "equipment" as ProductCategory }
    }
    return lead
  })
}

export function ManagerPrompts() {
  const { t, locale } = useLanguage()
  const [leads] = useState<Lead[]>(createPreAnalyzedLeads)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [checkedItems, setCheckedItems] = useState<Record<string, Record<string, boolean>>>({})
  const [copied, setCopied] = useState(false)

  const selectedLead = leads.find((l) => l.id === selectedId) ?? null
  const analyzedLeads = leads.filter((l) => l.category !== null)

  const currentChecklist: ChecklistItem[] =
    selectedLead?.category ? (checklists[selectedLead.category]?.[locale] ?? []) : []

  const leadChecked = selectedId ? (checkedItems[selectedId] ?? {}) : {}
  const completedCount = currentChecklist.filter((item) => leadChecked[item.id]).length

  function toggleItem(itemId: string) {
    if (!selectedId) return
    setCheckedItems((prev) => ({
      ...prev,
      [selectedId]: {
        ...(prev[selectedId] ?? {}),
        [itemId]: !(prev[selectedId]?.[itemId]),
      },
    }))
  }

  function copyGreeting() {
    if (!selectedLead?.category) return
    const categoryName = t.prompts.categories[selectedLead.category]
    const greeting =
      locale === "ru"
        ? `Добрый день! Вижу ваш запрос по ${categoryName}...`
        : `Good day! I see your request regarding ${categoryName}...`
    navigator.clipboard.writeText(greeting)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-semibold text-foreground">{t.prompts.title}</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left panel — analyzed leads */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">{t.filtering.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {analyzedLeads.map((lead) => (
              <button
                key={lead.id}
                onClick={() => setSelectedId(lead.id)}
                className={`w-full rounded-lg border p-3 text-left transition-colors ${
                  selectedId === lead.id
                    ? "border-primary bg-primary/10"
                    : "border-border hover:bg-muted"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{lead.name}</span>
                  <div className="flex items-center gap-2">
                    {lead.source === "site" ? (
                      <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                    ) : (
                      <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                    {lead.category && (
                      <Badge variant="secondary">
                        {t.prompts.categories[lead.category]}
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{lead.text}</p>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Right panel — recommendations */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-primary" />
              {t.prompts.recommendations}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedLead ? (
              <p className="py-8 text-center text-muted-foreground">{t.prompts.selectLead}</p>
            ) : (
              <div className="space-y-6">
                {/* Category badge */}
                {selectedLead.category && (
                  <div>
                    <Badge>{t.prompts.categories[selectedLead.category]}</Badge>
                  </div>
                )}

                {/* Checklist */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-foreground">{t.prompts.checklist}</h3>
                    <span className="text-sm text-muted-foreground">
                      {completedCount}/{currentChecklist.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {currentChecklist.map((item) => (
                      <div key={item.id} className="flex items-center gap-2">
                        <Checkbox
                          id={item.id}
                          checked={!!leadChecked[item.id]}
                          onCheckedChange={() => toggleItem(item.id)}
                        />
                        <Label
                          htmlFor={item.id}
                          className={`cursor-pointer ${
                            leadChecked[item.id] ? "text-muted-foreground line-through" : ""
                          }`}
                        >
                          {item.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Copy greeting button */}
                <div className="relative">
                  <Button onClick={copyGreeting} variant="outline" className="gap-2">
                    <Copy className="h-4 w-4" />
                    {t.prompts.copyGreeting}
                  </Button>
                  {copied && (
                    <span className="ml-3 inline-block animate-fade-in text-sm text-green-600 dark:text-green-400">
                      {t.prompts.copied}
                    </span>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
