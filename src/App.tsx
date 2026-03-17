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
