/**
 * Data service for fetching compliance data from backend
 */

import apiClient from "./api-client"

export interface ComplianceCategory {
  name: string
  status: "OK" | "Attention" | "Violations"
  score: number
  lastUpdated: string
  description: string
  requirements: number
  completed: number
}

export interface Violation {
  id: string
  title: string
  severity: "Critical" | "High" | "Medium"
  category: string
  rule: string
  description: string
  ruleKey: string
}

export interface ActionItem {
  id: string
  title: string
  priority: "High" | "Medium" | "Low"
  completed: boolean
  dueDate: string
}

export async function getComplianceCategories(): Promise<ComplianceCategory[]> {
  try {
    const response = await apiClient.get("/api/rules")
    const rules = response.data.data || []

    // Group rules by category and calculate stats
    const categoryMap = new Map<string, any>()

    rules.forEach((rule: any) => {
      const cat = rule.category
      if (!categoryMap.has(cat)) {
        categoryMap.set(cat, {
          name: cat,
          requirements: 0,
          completed: 0,
          status: "OK",
          score: 100,
        })
      }

      const category = categoryMap.get(cat)
      category.requirements += 1
      category.completed += 1
    })

    return Array.from(categoryMap.values()).map((cat) => ({
      name: cat.name,
      status: cat.score >= 80 ? "OK" : cat.score >= 50 ? "Attention" : "Violations",
      score: cat.score,
      lastUpdated: new Date().toISOString().split("T")[0],
      description: `${cat.name} compliance requirements`,
      requirements: cat.requirements,
      completed: cat.completed,
    }))
  } catch (error) {
    console.error("[DATA_SERVICE] Error fetching categories:", error)
    return []
  }
}

export async function getViolations(): Promise<Violation[]> {
  try {
    const response = await apiClient.get("/api/document/history")
    const documents = response.data.data || []

    const violationMap = new Map<string, Violation>()
    let counter = 0

    documents.forEach((doc: any) => {
      doc.violations?.forEach((v: any) => {
        const key = v.ruleKey
        if (!violationMap.has(key)) {
          counter++
          violationMap.set(key, {
            id: counter.toString(),
            title: v.title,
            severity: v.severity === "high" ? "Critical" : v.severity === "medium" ? "High" : "Medium",
            category: v.category || "General",
            rule: v.title,
            description: `Found in document: ${doc.originalFilename}`,
            ruleKey: v.ruleKey,
          })
        }
      })
    })

    return Array.from(violationMap.values())
  } catch (error) {
    console.error("[DATA_SERVICE] Error fetching violations:", error)
    return []
  }
}

export async function getActionPlan(): Promise<Array<{ quarter: string; actions: ActionItem[] }>> {
  try {
    // This would typically come from a separate API endpoint
    // For now, returning mock data based on violations
    const violations = await getViolations()

    const quarters = [
      { quarter: "Q4 2024", daysFromNow: 21 },
      { quarter: "Q1 2025", daysFromNow: 90 },
      { quarter: "Q2 2025", daysFromNow: 180 },
    ]

    return quarters.map(({ quarter, daysFromNow }, idx) => {
      const startIdx = idx * 3
      const actionItems = violations.slice(startIdx, startIdx + 3).map((v, actionIdx) => ({
        id: `action-${idx}-${actionIdx}`,
        title: `Resolve: ${v.title}`,
        priority: v.severity === "Critical" ? "High" : v.severity === "High" ? "Medium" : "Low",
        completed: false,
        dueDate: new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      }))

      // Add a default item if none exist
      if (actionItems.length === 0) {
        actionItems.push({
          id: `action-${idx}-default`,
          title: `${quarter} compliance review`,
          priority: "Medium",
          completed: idx === 2,
          dueDate: new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        })
      }

      return { quarter, actions: actionItems }
    })
  } catch (error) {
    console.error("[DATA_SERVICE] Error fetching action plan:", error)
    return []
  }
}
