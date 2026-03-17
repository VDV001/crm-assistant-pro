import { Outlet } from "react-router"
import { Sidebar } from "@/components/Sidebar"

export function Layout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 pt-16 md:pt-6">
        <Outlet />
      </main>
    </div>
  )
}
