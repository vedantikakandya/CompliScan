/**
 * Service for fetching compliance data from backend
 */

import apiClient from "./api-client"

export interface ComplianceCategory {
  name: string
  status: "OK" | "Attention" | "Violations"
  score: number
  color: string
}

export interface ComplianceData {
  overallScore: number
  categories: ComplianceCategory[]
  recentViolations: Array<{
    id: number
    rule: string
    severity: "Low" | "Medium" | "High" | "Critical"
    status: string
  }>
  timeline: Array<{
    id: number
    title: string
    dueDate: string
    priority: string
  }>
}

export async function getComplianceData(): Promise<ComplianceData> {
  try {
    // Fetch rules from backend
    const rulesResponse = await apiClient.get("/api/rules")
    const rules = rulesResponse.data.data || []

    // Fetch document history to calculate scores
    const historyResponse = await apiClient.get("/api/document/history")
    const documents = historyResponse.data.data || []

    // Calculate scores per category
    const categoryScores: { [key: string]: number[] } = {}
    documents.forEach((doc: any) => {
      const violations = doc.violations || []
      rules.forEach((rule: any) => {
        if (!categoryScores[rule.category]) {
          categoryScores[rule.category] = []
        }
        const hasViolation = violations.some((v: any) => v.ruleKey === rule.key)
        categoryScores[rule.category].push(hasViolation ? 0 : 100)
      })
    })

    // Calculate average scores per category
    const categories: ComplianceCategory[] = [
      "GST",
      "FSSAI",
      "Labour",
      "Fire Safety",
      "Licensing",
      "Environmental",
    ].map((cat) => {
      const scores = categoryScores[cat] || [100]
      const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      return {
        name: cat,
        status: avgScore >= 80 ? "OK" : avgScore >= 50 ? "Attention" : "Violations",
        score: avgScore,
        color: avgScore >= 80 ? "#10b981" : avgScore >= 50 ? "#f59e0b" : "#ef4444",
      }
    })

    // Calculate overall score
    const allScores = Object.values(categoryScores).flat()
    const overallScore = allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 82

    // Aggregate recent violations
    const violationMap = new Map<string, any>()
    documents.forEach((doc: any) => {
      doc.violations?.forEach((v: any, idx: number) => {
        const key = v.ruleKey
        if (!violationMap.has(key)) {
          violationMap.set(key, {
            id: idx,
            rule: v.title,
            severity: v.severity === "high" ? "Critical" : v.severity === "medium" ? "High" : "Medium",
            status: "Open",
          })
        }
      })
    })

    const recentViolations = Array.from(violationMap.values()).slice(0, 3)

    return {
      overallScore,
      categories,
      recentViolations,
      timeline: [
        { id: 1, title: "GST Return Filing", dueDate: "In 3 days", priority: "High" },
        { id: 2, title: "FSSAI License Renewal", dueDate: "In 15 days", priority: "Medium" },
        { id: 3, title: "Labor Audit", dueDate: "In 30 days", priority: "Low" },
      ],
    }
  } catch (error) {
    console.error("[COMPLIANCE_SERVICE] Error fetching data:", error)
    // Return mock data on error
    return {
      overallScore: 82,
      categories: [
        { name: "GST", status: "OK", score: 95, color: "#4f46e5" },
        { name: "FSSAI", status: "OK", score: 88, color: "#06b6d4" },
        { name: "Labour", status: "Attention", score: 65, color: "#f59e0b" },
        { name: "Fire Safety", status: "OK", score: 92, color: "#10b981" },
        { name: "Licensing", status: "Violations", score: 45, color: "#ef4444" },
        { name: "Environmental", status: "OK", score: 87, color: "#8b5cf6" },
      ],
      recentViolations: [
        { id: 1, rule: "Incomplete GST documentation", severity: "High", status: "Open" },
        { id: 2, rule: "Fire safety equipment expired", severity: "Critical", status: "Open" },
        { id: 3, rule: "Labor record discrepancy", severity: "Medium", status: "In Review" },
      ],
      timeline: [
        { id: 1, title: "GST Return Filing", dueDate: "In 3 days", priority: "High" },
        { id: 2, title: "FSSAI License Renewal", dueDate: "In 15 days", priority: "Medium" },
        { id: 3, title: "Labor Audit", dueDate: "In 30 days", priority: "Low" },
      ],
    }
  }
}
