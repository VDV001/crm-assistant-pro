import { Filter, MessageSquare, PhoneCall, Menu, X } from "lucide-react"
import { NavLink, useLocation } from "react-router"
import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { ThemeToggle } from "@/components/ThemeToggle"
import { LanguageToggle } from "@/components/LanguageToggle"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/filtering", icon: Filter, labelKey: "filtering" as const },
  { to: "/prompts", icon: MessageSquare, labelKey: "prompts" as const },
  { to: "/calls", icon: PhoneCall, labelKey: "callAnalysis" as const },
]

export function Sidebar() {
  const { t } = useLanguage()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isActive = (to: string) =>
    location.pathname === to || (to === "/filtering" && location.pathname === "/")

  return (
    <>
      {/* Mobile hamburger */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-border bg-background px-4 py-2 md:hidden">
        <span className="text-sm font-semibold text-foreground">{t.common.appName}</span>
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-background transition-transform md:static md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center px-6">
          <span className="text-lg font-semibold text-foreground">{t.common.appName}</span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-2">
          {navItems.map(({ to, icon: Icon, labelKey }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(to)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {t.nav[labelKey]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 border-t border-border px-3 py-3">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </aside>
    </>
  )
}
