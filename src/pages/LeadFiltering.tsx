import { useState } from "react"
import type { Lead, LeadStatus } from "@/types"
import { useLanguage } from "@/contexts/LanguageContext"
import { initialLeads } from "@/data/leads"
import { analyzeLead } from "@/services/leadService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Zap } from "lucide-react"

const statusVariant: Record<LeadStatus, "default" | "secondary" | "destructive" | "outline" | "success" | "warning"> = {
  new: "secondary",
  analyzing: "default",
  spam: "destructive",
  low_potential: "outline",
  repeat: "warning",
  high_priority: "success",
}

function truncate(text: string, max: number) {
  return text.length > max ? text.slice(0, max) + "…" : text
}

function scoreColor(score: number | null): string {
  if (score === null) return ""
  if (score < 30) return "text-destructive"
  if (score <= 60) return "text-warning"
  return "text-success"
}

export function LeadFiltering() {
  const { t } = useLanguage()
  const [leads, setLeads] = useState<Lead[]>(() => [...initialLeads])

  const updateLead = (id: string, patch: Partial<Lead>) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)))
  }

  const handleAnalyze = async (lead: Lead) => {
    updateLead(lead.id, { status: "analyzing" })
    const result = await analyzeLead(lead)
    updateLead(lead.id, {
      status: result.status,
      score: result.score,
      category: result.category,
    })
  }

  const handleAnalyzeAll = () => {
    leads
      .filter((l) => l.status === "new")
      .forEach((lead) => handleAnalyze(lead))
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">
          {t.filtering.title}
        </h1>
        <Button onClick={handleAnalyzeAll}>
          <Zap className="mr-2 h-4 w-4" />
          {t.filtering.analyzeAll}
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium sr-only">
            {t.filtering.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50 text-left">
                  <th className="px-4 py-3 font-medium">{t.filtering.name}</th>
                  <th className="px-4 py-3 font-medium">{t.filtering.source}</th>
                  <th className="px-4 py-3 font-medium">{t.filtering.request}</th>
                  <th className="px-4 py-3 font-medium">{t.filtering.status}</th>
                  <th className="px-4 py-3 font-medium text-center">{t.filtering.score}</th>
                  <th className="px-4 py-3 font-medium text-center">{t.filtering.actions}</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b transition-colors hover:bg-muted/40"
                  >
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">
                      {lead.name}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={lead.source === "site" ? "secondary" : "outline"}>
                        {lead.source === "site" ? "Site" : "Email"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 max-w-xs" title={lead.text}>
                      {truncate(lead.text, 60)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={statusVariant[lead.status]}
                        className={lead.status === "analyzing" ? "animate-pulse" : ""}
                      >
                        {t.filtering.statuses[lead.status]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`font-semibold ${scoreColor(lead.score)}`}>
                        {lead.score !== null ? lead.score : "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={lead.status !== "new"}
                        onClick={() => handleAnalyze(lead)}
                      >
                        {t.filtering.analyze}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
