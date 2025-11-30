"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Layout } from "@/components/layout"
import { Dashboard } from "@/components/pages/dashboard"
import { DocumentUpload } from "@/components/pages/document-upload"
import { ComplianceCategories } from "@/components/pages/compliance-categories"
import { ViolationsPanel } from "@/components/pages/violations-panel"
import { ActionPlan } from "@/components/pages/action-plan"
import { RiskForecast } from "@/components/pages/risk-forecast"
import { RuleMonitor } from "@/components/pages/rule-monitor"
import { FisItPanel } from "@/components/pages/fis-it-panel"

export default function Home() {
  const router = useRouter()
  const { isAuthenticated, isLoading, user } = useAuth()
  const [currentPage, setCurrentPage] = useState("dashboard")

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  const pages: { [key: string]: React.ComponentType } = {
    dashboard: Dashboard,
    upload: DocumentUpload,
    categories: ComplianceCategories,
    violations: ViolationsPanel,
    "action-plan": ActionPlan,
    "risk-forecast": RiskForecast,
    "rule-monitor": RuleMonitor,
    "fis-it": FisItPanel,
  }

  const CurrentPage = pages[currentPage]

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      <CurrentPage />
    </Layout>
  )
}
