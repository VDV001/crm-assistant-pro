export type LeadSource = "site" | "email"
export type LeadStatus = "new" | "analyzing" | "spam" | "low_potential" | "repeat" | "high_priority"
export type ProductCategory = "equipment" | "service" | "consultation"

export interface Lead {
  id: string
  name: string
  source: LeadSource
  text: string
  status: LeadStatus
  score: number | null
  category: ProductCategory | null
  createdAt: string
}

export interface ChecklistItem {
  id: string
  label: string
  checked: boolean
}

export interface CallTranscriptLine {
  role: "manager" | "client"
  text: string
  timestamp: string
}

export interface AuditResult {
  score: number
  missed: string[]
  praise: string[]
}
