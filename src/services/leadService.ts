import type { Lead, LeadStatus, ProductCategory } from "@/types"

export interface AnalysisResult {
  status: LeadStatus
  score: number
  category: ProductCategory
}

export function analyzeLead(lead: Lead): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const text = lead.text.toLowerCase()
      let status: LeadStatus
      let score: number
      let category: ProductCategory = "consultation"

      if (text.includes("реклам") || text.includes("спам") || text.includes("предлагаем размещение")) {
        status = "spam"
        score = Math.floor(Math.random() * 15) + 1
      } else if (text.includes("купить") && /\d{2,}/.test(text)) {
        status = "high_priority"
        score = Math.floor(Math.random() * 15) + 85
        category = "equipment"
      } else if (text.includes("повтор") || text.includes("снова") || text.includes("ещё раз")) {
        status = "repeat"
        score = Math.floor(Math.random() * 20) + 30
      } else if (text.includes("поломк") || text.includes("ремонт") || text.includes("не работает")) {
        status = "high_priority"
        score = Math.floor(Math.random() * 15) + 75
        category = "service"
      } else if (text.includes("узнать") || text.includes("консультац") || text.includes("вопрос")) {
        status = "low_potential"
        score = Math.floor(Math.random() * 25) + 25
        category = "consultation"
      } else {
        const statuses: LeadStatus[] = ["low_potential", "high_priority"]
        status = statuses[Math.floor(Math.random() * statuses.length)]
        score = Math.floor(Math.random() * 60) + 20
      }

      resolve({ status, score, category })
    }, 1500)
  })
}
