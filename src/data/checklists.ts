import type { ChecklistItem } from "@/types"

export const checklists: Record<string, { ru: ChecklistItem[]; en: ChecklistItem[] }> = {
  equipment: {
    ru: [
      { id: "eq1", label: "Уточнить бюджет", checked: false },
      { id: "eq2", label: "Уточнить сроки поставки", checked: false },
      { id: "eq3", label: "Уточнить количество единиц", checked: false },
      { id: "eq4", label: "Уточнить место установки", checked: false },
      { id: "eq5", label: "Предложить альтернативные модели", checked: false },
    ],
    en: [
      { id: "eq1", label: "Clarify budget", checked: false },
      { id: "eq2", label: "Clarify delivery timeline", checked: false },
      { id: "eq3", label: "Clarify quantity", checked: false },
      { id: "eq4", label: "Clarify installation location", checked: false },
      { id: "eq5", label: "Suggest alternative models", checked: false },
    ],
  },
  service: {
    ru: [
      { id: "sv1", label: "Уточнить тип поломки", checked: false },
      { id: "sv2", label: "Определить срочность", checked: false },
      { id: "sv3", label: "Узнать модель устройства", checked: false },
      { id: "sv4", label: "Проверить гарантию", checked: false },
    ],
    en: [
      { id: "sv1", label: "Clarify type of malfunction", checked: false },
      { id: "sv2", label: "Determine urgency", checked: false },
      { id: "sv3", label: "Get device model", checked: false },
      { id: "sv4", label: "Check warranty status", checked: false },
    ],
  },
  consultation: {
    ru: [
      { id: "cn1", label: "Выявить основную потребность", checked: false },
      { id: "cn2", label: "Предложить подходящий продукт", checked: false },
      { id: "cn3", label: "Отправить коммерческое предложение", checked: false },
    ],
    en: [
      { id: "cn1", label: "Identify core need", checked: false },
      { id: "cn2", label: "Suggest suitable product", checked: false },
      { id: "cn3", label: "Send commercial proposal", checked: false },
    ],
  },
}
