# CRM Assistant Pro - Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build an AI CRM Assistant demo (for investors/clients) with lead filtering + scoring, manager call prompts, and call analysis — bilingual (RU/EN), light/dark theme, minimal modern design.

**Architecture:** Vite + React 19 + TypeScript SPA. React Router 7 (declarative/library mode with `createBrowserRouter`). shadcn/ui components on Radix UI primitives. ThemeProvider for dark/light. i18n via custom context (lightweight, no heavy lib). Mock data + service layer abstracted behind interfaces ready for real API.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, React Router 7, lucide-react, Radix UI primitives

---

## Definition of Done

### Per-Task DoD
Every task is considered done when ALL of the following are met:
- [ ] Code compiles without TypeScript errors (`npx tsc --noEmit`)
- [ ] App runs without console errors (`npm run dev`)
- [ ] New/modified components render correctly in both **dark** and **light** themes
- [ ] All UI strings use `useLanguage()` hook — no hardcoded text in components
- [ ] Both **RU** and **EN** locales display correctly
- [ ] Changes are committed with a descriptive message

### Feature-Specific DoD

**Lead Filtering Page:**
- [ ] All 10 mock leads render in a table/card list
- [ ] "Analyze" button per lead triggers 1.5s loading state, then resolves to status + score
- [ ] "Analyze All" button processes all `new` leads
- [ ] Status badges show correct colors (green=high_priority, red=spam, gray=low_potential, orange=repeat, blue pulse=analyzing)
- [ ] Score displays as number 0-100 with color gradient
- [ ] Row hover highlights background

**Manager Prompts Page:**
- [ ] Left panel shows only analyzed leads
- [ ] Clicking a lead shows correct checklist (equipment/service/consultation) in right panel
- [ ] Checkboxes are interactive, progress counter updates
- [ ] "Copy greeting" button copies localized text to clipboard
- [ ] Toast/notification confirms successful copy

**Call Analysis Page:**
- [ ] Visual audio player renders with play/pause, progress slider, timestamp
- [ ] Transcript displays as chat bubbles — Manager (left/blue) vs Client (right/neutral)
- [ ] "Run AI Audit" button shows 2s loading, then renders results panel
- [ ] Score displays in circular indicator (8/10)
- [ ] "Missed" and "Praise" lists render with appropriate icons/colors

### Project-Wide DoD (Final)
- [ ] All 3 pages fully functional with no placeholder content
- [ ] Theme toggle (dark/light) works globally, persists in localStorage
- [ ] Language toggle (RU/EN) works globally, persists in localStorage
- [ ] Sidebar navigation highlights active route
- [ ] Page transitions have fade-in animation
- [ ] AI action buttons have glow effect (`animate-glow`)
- [ ] Mobile responsive: sidebar collapses, tables stack to cards
- [ ] Shared leads state persists across page navigation (LeadsContext)
- [ ] API service layer exists with interface ready for backend swap
- [ ] `npm run build` completes without errors
- [ ] No `any` types in TypeScript (strict mode)
- [ ] No hardcoded Russian/English strings outside i18n files

---

## Task 1: Project Scaffold — Vite + React + TypeScript

**Files:**
- Create: entire project via CLI
- Modify: `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`

**Step 1: Initialize Vite project**

Run:
```bash
cd /Users/daniil/git/crm-assistant-pro
npm create vite@latest . -- --template react-ts
```
Expected: Project files created (src/, index.html, vite.config.ts, etc.)

**Step 2: Install core dependencies**

Run:
```bash
npm install react-router react-router-dom lucide-react clsx tailwind-merge class-variance-authority @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-checkbox @radix-ui/react-tabs @radix-ui/react-select @radix-ui/react-label @radix-ui/react-dialog @radix-ui/react-tooltip
```

**Step 3: Install Tailwind CSS v4**

Run:
```bash
npm install tailwindcss @tailwindcss/vite
```

**Step 4: Configure Vite with Tailwind plugin**

Modify `vite.config.ts`:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

**Step 5: Configure tsconfig path aliases**

In `tsconfig.app.json`, add under `compilerOptions`:
```json
{
  "baseUrl": ".",
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

**Step 6: Setup Tailwind CSS entry**

Replace `src/index.css` with:
```css
@import "tailwindcss";

@theme {
  --color-background: var(--bg);
  --color-foreground: var(--fg);
  --color-card: var(--card);
  --color-card-foreground: var(--card-fg);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-fg);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-fg);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-fg);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-fg);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-fg);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-success: var(--success);
  --color-success-foreground: var(--success-fg);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-fg);
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

:root {
  --bg: #ffffff;
  --fg: #0f172a;
  --card: #ffffff;
  --card-fg: #0f172a;
  --primary: #3b82f6;
  --primary-fg: #ffffff;
  --secondary: #f1f5f9;
  --secondary-fg: #334155;
  --muted: #f1f5f9;
  --muted-fg: #64748b;
  --accent: #f1f5f9;
  --accent-fg: #0f172a;
  --destructive: #ef4444;
  --destructive-fg: #ffffff;
  --border: #e2e8f0;
  --input: #e2e8f0;
  --ring: #3b82f6;
  --success: #22c55e;
  --success-fg: #ffffff;
  --warning: #f59e0b;
  --warning-fg: #ffffff;
}

.dark {
  --bg: #0f172a;
  --fg: #f8fafc;
  --card: #1e293b;
  --card-fg: #f8fafc;
  --primary: #3b82f6;
  --primary-fg: #ffffff;
  --secondary: #1e293b;
  --secondary-fg: #94a3b8;
  --muted: #1e293b;
  --muted-fg: #64748b;
  --accent: #1e293b;
  --accent-fg: #f8fafc;
  --destructive: #ef4444;
  --destructive-fg: #ffffff;
  --border: rgba(255, 255, 255, 0.1);
  --input: rgba(255, 255, 255, 0.1);
  --ring: #3b82f6;
  --success: #22c55e;
  --success-fg: #ffffff;
  --warning: #f59e0b;
  --warning-fg: #ffffff;
}

* {
  border-color: var(--border);
}

body {
  background-color: var(--bg);
  color: var(--fg);
  font-family: var(--font-sans);
}
```

**Step 7: Add Inter font to index.html**

Add to `<head>` in `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Step 8: Init git and commit**

Run:
```bash
cd /Users/daniil/git/crm-assistant-pro
git init
echo "node_modules/\ndist/\n.DS_Store" > .gitignore
git add -A
git commit -m "chore: scaffold Vite + React + TS + Tailwind v4 project"
```

---

## Task 2: Utility Functions + shadcn/ui Base Components

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/badge.tsx`
- Create: `src/components/ui/card.tsx`
- Create: `src/components/ui/checkbox.tsx`
- Create: `src/components/ui/switch.tsx`
- Create: `src/components/ui/tabs.tsx`
- Create: `src/components/ui/select.tsx`
- Create: `src/components/ui/input.tsx`
- Create: `src/components/ui/label.tsx`
- Create: `src/components/ui/slider.tsx`
- Create: `src/components/ui/tooltip.tsx`

**Step 1: Create cn utility**

Create `src/lib/utils.ts`:
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**Step 2: Create all shadcn/ui components**

Copy component code from shadcn/ui registry for each file listed above. Use the standard shadcn patterns with Radix primitives, `cn()` utility, and CVA for variants. Components: Button (default/destructive/outline/secondary/ghost/link + sizes), Badge (default/secondary/destructive/outline + custom success/warning), Card (Card/Header/Title/Description/Content/Footer), Checkbox, Switch, Tabs, Select, Input, Label, Slider, Tooltip.

**Step 3: Commit**

```bash
git add src/lib/ src/components/ui/
git commit -m "feat: add shadcn/ui base components and cn utility"
```

---

## Task 3: Theme Provider (Dark/Light)

**Files:**
- Create: `src/contexts/ThemeContext.tsx`
- Create: `src/components/ThemeToggle.tsx`

**Step 1: Create ThemeProvider**

Create `src/contexts/ThemeContext.tsx`:
```typescript
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeProviderContext = createContext<ThemeProviderState>({
  theme: "system",
  setTheme: () => null,
})

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "crm-theme",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  )

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      root.classList.add(systemTheme)
      return
    }
    root.classList.add(theme)
  }, [theme])

  return (
    <ThemeProviderContext.Provider
      value={{
        theme,
        setTheme: (t: Theme) => {
          localStorage.setItem(storageKey, t)
          setTheme(t)
        },
      }}
    >
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}
```

**Step 2: Create ThemeToggle component**

Create `src/components/ThemeToggle.tsx` — minimal Sun/Moon toggle button using lucide-react icons, `useTheme()` hook, smooth transition animation.

**Step 3: Commit**

```bash
git add src/contexts/ src/components/ThemeToggle.tsx
git commit -m "feat: add theme provider with dark/light/system toggle"
```

---

## Task 4: i18n — Bilingual Support (RU/EN)

**Files:**
- Create: `src/contexts/LanguageContext.tsx`
- Create: `src/i18n/ru.ts`
- Create: `src/i18n/en.ts`
- Create: `src/i18n/index.ts`
- Create: `src/components/LanguageToggle.tsx`

**Step 1: Create translation files**

`src/i18n/ru.ts` — all UI strings in Russian:
```typescript
export const ru = {
  nav: {
    filtering: "Фильтрация",
    prompts: "Подсказки",
    callAnalysis: "Анализ звонков",
  },
  filtering: {
    title: "Фильтрация лидов",
    analyze: "Анализ",
    analyzeAll: "Анализировать все",
    name: "Имя",
    source: "Источник",
    request: "Запрос",
    status: "Статус",
    score: "Балл",
    actions: "Действия",
    statuses: {
      new: "Новый",
      analyzing: "Анализ...",
      spam: "Спам",
      low_potential: "Низкий потенциал",
      repeat: "Повтор",
      high_priority: "Высокий приоритет",
    },
  },
  prompts: {
    title: "Подсказки менеджеру",
    selectLead: "Выберите лида",
    recommendations: "Рекомендации по звонку",
    copyGreeting: "Копировать приветствие",
    copied: "Скопировано!",
    checklist: "Чек-лист",
    categories: {
      equipment: "Оборудование",
      service: "Сервис",
      consultation: "Консультация",
    },
  },
  calls: {
    title: "Анализ звонков",
    transcription: "Транскрибация звонка",
    runAudit: "Запустить AI Аудит",
    score: "Оценка",
    missed: "Что упущено",
    praise: "Похвала",
    manager: "Менеджер",
    client: "Клиент",
  },
  common: {
    loading: "Загрузка...",
    appName: "CRM Assistant Pro",
  },
} as const
```

`src/i18n/en.ts` — mirror structure in English.

`src/i18n/index.ts` — re-export both.

**Step 2: Create LanguageContext**

`src/contexts/LanguageContext.tsx`:
```typescript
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
```

**Step 3: Create LanguageToggle**

Simple RU/EN button toggle.

**Step 4: Commit**

```bash
git add src/i18n/ src/contexts/LanguageContext.tsx src/components/LanguageToggle.tsx
git commit -m "feat: add bilingual i18n support (RU/EN)"
```

---

## Task 5: Layout + Sidebar + React Router

**Files:**
- Create: `src/components/Layout.tsx`
- Create: `src/components/Sidebar.tsx`
- Create: `src/pages/LeadFiltering.tsx` (placeholder)
- Create: `src/pages/ManagerPrompts.tsx` (placeholder)
- Create: `src/pages/CallAnalysis.tsx` (placeholder)
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`

**Step 1: Create Sidebar component**

`src/components/Sidebar.tsx`:
- Logo/app name at top
- 3 navigation links with lucide-react icons: Filter -> `/filtering`, MessageSquare -> `/prompts`, PhoneCall -> `/calls`
- Active link highlighted with accent color
- ThemeToggle and LanguageToggle at bottom
- Collapsible on mobile (hamburger menu or slide-out)
- Minimal design: thin border-right separator, clean icons, subtle hover states

**Step 2: Create Layout component**

`src/components/Layout.tsx`:
- Sidebar on left (w-64, collapsible to w-16 on icon-only mode)
- Main content area with `<Outlet />` from react-router
- Responsive: on mobile, sidebar becomes bottom nav or overlay

**Step 3: Create placeholder pages**

Each page: simple div with page title, will be filled in later tasks.

**Step 4: Setup routing in App.tsx**

```typescript
import { createBrowserRouter, RouterProvider } from "react-router"
import { ThemeProvider } from "@/contexts/ThemeContext"
import { LanguageProvider } from "@/contexts/LanguageContext"
import { Layout } from "@/components/Layout"
import { LeadFiltering } from "@/pages/LeadFiltering"
import { ManagerPrompts } from "@/pages/ManagerPrompts"
import { CallAnalysis } from "@/pages/CallAnalysis"

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LeadFiltering },
      { path: "filtering", Component: LeadFiltering },
      { path: "prompts", Component: ManagerPrompts },
      { path: "calls", Component: CallAnalysis },
    ],
  },
])

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </ThemeProvider>
  )
}
```

**Step 5: Verify app runs**

Run: `npm run dev`
Expected: App loads, sidebar shows 3 links, clicking navigates between placeholder pages, theme toggle works, language toggle works.

**Step 6: Commit**

```bash
git add src/
git commit -m "feat: add layout, sidebar navigation, and React Router"
```

---

## Task 6: Lead Data + Service Layer

**Files:**
- Create: `src/types/index.ts`
- Create: `src/data/leads.ts`
- Create: `src/services/leadService.ts`

**Step 1: Define types**

`src/types/index.ts`:
```typescript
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
```

**Step 2: Create mock leads data**

`src/data/leads.ts` — 10 realistic Russian-language leads:
```typescript
import { Lead } from "@/types"

export const initialLeads: Lead[] = [
  {
    id: "1",
    name: "Иванов Алексей",
    source: "site",
    text: "Хочу купить 100 штук промышленных насосов для нового цеха",
    status: "new",
    score: null,
    category: null,
    createdAt: "2026-03-15",
  },
  {
    id: "2",
    name: "ООО РекламаПлюс",
    source: "email",
    text: "Предлагаем размещение рекламы на нашей платформе, скидка 50%",
    status: "new",
    score: null,
    category: null,
    createdAt: "2026-03-15",
  },
  // ... 8 more with varied text including keywords for scoring logic
]
```

**Step 3: Create lead service with scoring**

`src/services/leadService.ts`:
```typescript
import { Lead, LeadStatus } from "@/types"

interface AnalysisResult {
  status: LeadStatus
  score: number
  category: "equipment" | "service" | "consultation"
}

export function analyzeLead(lead: Lead): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const text = lead.text.toLowerCase()
      let status: LeadStatus
      let score: number
      let category: "equipment" | "service" | "consultation" = "consultation"

      // Keyword-based scoring
      if (text.includes("реклам") || text.includes("спам") || text.includes("предлагаем размещение")) {
        status = "spam"
        score = Math.floor(Math.random() * 15) + 1 // 1-15
      } else if (text.includes("купить") && /\d{2,}/.test(text)) {
        status = "high_priority"
        score = Math.floor(Math.random() * 15) + 85 // 85-100
        category = "equipment"
      } else if (text.includes("повтор") || text.includes("снова") || text.includes("ещё раз")) {
        status = "repeat"
        score = Math.floor(Math.random() * 20) + 30 // 30-50
      } else if (text.includes("поломк") || text.includes("ремонт") || text.includes("не работает")) {
        status = "high_priority"
        score = Math.floor(Math.random() * 15) + 75 // 75-90
        category = "service"
      } else if (text.includes("узнать") || text.includes("консультац") || text.includes("вопрос")) {
        status = "low_potential"
        score = Math.floor(Math.random() * 25) + 25 // 25-50
        category = "consultation"
      } else {
        // Random for rest
        const statuses: LeadStatus[] = ["low_potential", "high_priority"]
        status = statuses[Math.floor(Math.random() * statuses.length)]
        score = Math.floor(Math.random() * 60) + 20 // 20-80
      }

      resolve({ status, score, category })
    }, 1500)
  })
}
```

**Step 4: Commit**

```bash
git add src/types/ src/data/ src/services/
git commit -m "feat: add types, mock lead data, and lead analysis service with scoring"
```

---

## Task 7: Lead Filtering Page — Full UI

**Files:**
- Modify: `src/pages/LeadFiltering.tsx`

**Step 1: Implement LeadFiltering page**

Full implementation with:
- Page header with title and "Analyze All" button
- Table/card list of leads using Card components
- Each row: Name, Source badge (Site/Email), Request text (truncated to ~60 chars with tooltip for full), Status Badge (colored), Score (circular progress or number badge), "Analyze" button
- Status badge colors:
  - `new` — neutral/gray
  - `analyzing` — blue with pulse animation (`animate-pulse`)
  - `spam` — red/destructive
  - `low_potential` — gray/muted
  - `repeat` — orange/warning
  - `high_priority` — green/success
- Score display: number 0-100 with color gradient (red < 30, yellow 30-60, green > 60)
- Row hover effect: subtle background highlight
- Fade-in animation on page mount
- Uses `useLanguage()` for all labels

**Step 2: Verify**

Run: `npm run dev`, navigate to filtering page. Click "Analyze" on a lead — should show analyzing state for 1.5s then resolved status + score.

**Step 3: Commit**

```bash
git add src/pages/LeadFiltering.tsx
git commit -m "feat: implement lead filtering page with table, status badges, and scoring"
```

---

## Task 8: Manager Prompts Page — Full UI

**Files:**
- Create: `src/data/checklists.ts`
- Modify: `src/pages/ManagerPrompts.tsx`

**Step 1: Create checklist data**

`src/data/checklists.ts`:
```typescript
import { ChecklistItem } from "@/types"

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
```

**Step 2: Implement ManagerPrompts page**

Two-panel layout:
- **Left panel**: List of leads (from shared state or re-imported mock data). Only show analyzed leads. Click to select.
- **Right panel**: "AI Assistant" styled panel:
  - Header: "Recommendations for call" (localized)
  - Detected product category badge
  - Interactive checklist with Checkbox components (check items off as manager completes them)
  - Progress indicator (e.g. "3/5 completed")
  - "Copy greeting script" button that copies: "Добрый день! Вижу ваш запрос по [Category]..." / "Good day! I see your request regarding [Category]..."
  - Toast/notification on successful copy

**Step 3: Verify**

Navigate to prompts page. Select a lead from left panel. Right panel shows appropriate checklist. Check items. Copy greeting works.

**Step 4: Commit**

```bash
git add src/data/checklists.ts src/pages/ManagerPrompts.tsx
git commit -m "feat: implement manager prompts page with checklists and copy greeting"
```

---

## Task 9: Call Analysis Page — Transcription + Audio Player

**Files:**
- Create: `src/data/transcript.ts`
- Modify: `src/pages/CallAnalysis.tsx`

**Step 1: Create mock transcript**

`src/data/transcript.ts` — realistic manager-client dialog (~20 lines):
```typescript
import { CallTranscriptLine } from "@/types"

export const mockTranscript: { ru: CallTranscriptLine[]; en: CallTranscriptLine[] } = {
  ru: [
    { role: "manager", text: "Добрый день! Компания ТехноПром, менеджер Алексей. Чем могу помочь?", timestamp: "00:00" },
    { role: "client", text: "Здравствуйте! Нам нужно закупить партию промышленных насосов.", timestamp: "00:05" },
    { role: "manager", text: "Отлично! Какой объём закупки вы рассматриваете?", timestamp: "00:12" },
    { role: "client", text: "Примерно 50 единиц, но точное количество зависит от цены.", timestamp: "00:18" },
    { role: "manager", text: "Понял. У нас есть несколько моделей. Какие характеристики для вас важны?", timestamp: "00:25" },
    { role: "client", text: "Производительность не менее 100 литров в минуту и надёжность.", timestamp: "00:32" },
    { role: "manager", text: "Рекомендую модель PN-500. Она как раз подходит под ваши требования.", timestamp: "00:40" },
    { role: "client", text: "А какая цена за единицу?", timestamp: "00:48" },
    { role: "manager", text: "При заказе от 50 штук — 45 000 рублей за единицу.", timestamp: "00:53" },
    { role: "client", text: "Это дороговато. У конкурентов видели дешевле.", timestamp: "01:00" },
    { role: "manager", text: "Понимаю ваше беспокойство. Но наша модель имеет гарантию 3 года и бесплатное ТО первый год.", timestamp: "01:08" },
    { role: "client", text: "Хм, это интересно. А сроки поставки?", timestamp: "01:18" },
    { role: "manager", text: "2-3 недели с момента подтверждения заказа.", timestamp: "01:24" },
    { role: "client", text: "Хорошо, пришлите коммерческое предложение на почту.", timestamp: "01:30" },
    { role: "manager", text: "Конечно! Отправлю в течение часа. Спасибо за обращение!", timestamp: "01:35" },
  ],
  en: [
    { role: "manager", text: "Good day! TechnoProm company, manager Alexey. How can I help?", timestamp: "00:00" },
    { role: "client", text: "Hello! We need to purchase a batch of industrial pumps.", timestamp: "00:05" },
    // ... mirror of Russian version
  ],
}
```

**Step 2: Implement CallAnalysis page**

Three sections:
1. **Audio Player** (visual only):
   - Styled progress bar (Slider component)
   - Play/Pause button, timestamp display (00:00 / 01:35)
   - Simulated playback: clicking Play advances the slider over time, highlights current transcript line
   - Volume control slider

2. **Transcription panel**:
   - Each line styled by role: Manager (left-aligned, blue accent) / Client (right-aligned, neutral)
   - Chat-bubble style
   - Timestamps shown
   - Active line highlighted during "playback"

3. **AI Audit button** (placeholder — implemented in next task)

**Step 3: Commit**

```bash
git add src/data/transcript.ts src/pages/CallAnalysis.tsx
git commit -m "feat: implement call analysis page with transcript and visual audio player"
```

---

## Task 10: Call Analysis — AI Audit Results

**Files:**
- Create: `src/services/auditService.ts`
- Modify: `src/pages/CallAnalysis.tsx`

**Step 1: Create audit service**

`src/services/auditService.ts`:
```typescript
import { AuditResult } from "@/types"

export function runAudit(): Promise<AuditResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        score: 8,
        missed: [
          "Не уточнил бюджет клиента",
          "Не предложил альтернативную модель",
          "Не спросил о предыдущем опыте использования",
        ],
        praise: [
          "Отлично отработал возражение по цене",
          "Предложил гарантию и ТО как аргумент",
          "Вежливый и профессиональный тон",
        ],
      })
    }, 2000)
  })
}
```

(Add bilingual version with en translations)

**Step 2: Add audit UI to CallAnalysis**

- "Run AI Audit" button with loading state (2s spinner)
- Results panel (appears after loading):
  - **Score**: circular progress indicator showing 8/10, with color coding
  - **Missed items**: list with red/warning icons
  - **Praise items**: list with green/success icons
- Fade-in animation for results

**Step 3: Commit**

```bash
git add src/services/auditService.ts src/pages/CallAnalysis.tsx
git commit -m "feat: add AI audit with score, missed items, and praise"
```

---

## Task 11: Shared State (Leads Context)

**Files:**
- Create: `src/contexts/LeadsContext.tsx`
- Modify: `src/pages/LeadFiltering.tsx` — use context
- Modify: `src/pages/ManagerPrompts.tsx` — use context

**Step 1: Create LeadsContext**

Wraps `initialLeads` in context so both filtering and prompts pages share state. Provides `analyzeLead`, `analyzeAll`, `leads` state.

**Step 2: Update pages to use context**

Replace local state with context consumers.

**Step 3: Verify cross-page state**

Analyze a lead on filtering page -> navigate to prompts -> lead shows with its analyzed category.

**Step 4: Commit**

```bash
git add src/contexts/LeadsContext.tsx src/pages/
git commit -m "feat: add shared leads context for cross-page state"
```

---

## Task 12: Final Polish — Animations, Responsiveness, Glow Effects

**Files:**
- Modify: `src/index.css` — add animation utilities
- Modify: `src/components/Sidebar.tsx` — mobile responsiveness
- Modify: all pages — add fade-in transitions

**Step 1: Add CSS animations**

In `src/index.css`:
```css
@keyframes fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 8px rgba(59, 130, 246, 0.3); }
  50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.6); }
}

.animate-fade-in {
  animation: fade-in 0.4s ease-out;
}

.animate-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}
```

**Step 2: Mobile responsiveness**

- Sidebar: hidden on `md` breakpoint, replaced with bottom tab bar or hamburger overlay
- Tables: horizontal scroll or stack to cards on mobile
- Two-panel layouts: stack vertically on mobile

**Step 3: AI glow effects**

Add `animate-glow` class to AI action buttons and "analyzing" badges.

**Step 4: Final verification**

Run: `npm run dev`
- Test all 3 pages
- Test theme toggle (dark/light)
- Test language toggle (RU/EN)
- Test mobile viewport (resize browser)
- Test full lead analysis flow: analyze -> prompts -> call analysis

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: add animations, mobile responsiveness, and AI glow effects"
```

---

## Task 13: API Service Layer Abstraction

**Files:**
- Create: `src/services/api.ts`

**Step 1: Create API abstraction**

```typescript
// Abstract interface — currently uses mock data, ready to swap for real API
const API_BASE = import.meta.env.VITE_API_URL || ""

interface ApiClient {
  getLeads(): Promise<Lead[]>
  analyzeLead(id: string): Promise<AnalysisResult>
  getTranscript(callId: string): Promise<CallTranscriptLine[]>
  runAudit(callId: string): Promise<AuditResult>
}

// Mock implementation
export const api: ApiClient = {
  async getLeads() { /* return initialLeads */ },
  async analyzeLead(id) { /* delegate to leadService */ },
  async getTranscript(callId) { /* return mockTranscript */ },
  async runAudit(callId) { /* delegate to auditService */ },
}
```

**Step 2: Commit**

```bash
git add src/services/api.ts
git commit -m "feat: add API service layer abstraction for future backend integration"
```

---

## Summary

| Task | Description | Est. |
|------|-------------|------|
| 1 | Project scaffold (Vite + React + TS + Tailwind) | 5 min |
| 2 | shadcn/ui base components | 5 min |
| 3 | Theme provider (dark/light) | 3 min |
| 4 | i18n (RU/EN) | 5 min |
| 5 | Layout + Sidebar + Router | 5 min |
| 6 | Lead types + mock data + service | 5 min |
| 7 | Lead Filtering page (full UI) | 10 min |
| 8 | Manager Prompts page (full UI) | 10 min |
| 9 | Call Analysis — transcript + player | 10 min |
| 10 | Call Analysis — AI audit | 5 min |
| 11 | Shared leads context | 5 min |
| 12 | Polish — animations, responsive, glow | 5 min |
| 13 | API service layer abstraction | 3 min |
