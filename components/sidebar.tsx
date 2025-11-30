"use client"

import { LayoutDashboard, Upload, Shield, AlertTriangle, CheckSquare, TrendingUp, ScrollText, Cog } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "upload", label: "Upload Documents", icon: Upload },
    { id: "categories", label: "Compliance", icon: Shield },
    { id: "violations", label: "Violations", icon: AlertTriangle },
    { id: "action-plan", label: "Action Plan", icon: CheckSquare },
    { id: "risk-forecast", label: "Risk Forecast", icon: TrendingUp },
    { id: "rule-monitor", label: "Rule Monitor", icon: ScrollText },
    { id: "fis-it", label: "FIS-IT Panel", icon: Cog },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center font-bold text-lg">
            ⚙️
          </div>
          <div>
            <h1 className="font-semibold text-sidebar-foreground">AI Compliance</h1>
            <p className="text-xs text-muted-foreground">Engine</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id

            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <button className="w-full px-4 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors flex items-center justify-center gap-2">
          <span>Settings</span>
        </button>
      </div>
    </aside>
  )
}
