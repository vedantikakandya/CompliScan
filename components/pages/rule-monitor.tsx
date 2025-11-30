"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const ruleUpdates = [
  {
    id: 1,
    title: "New GST Compliance Requirement",
    date: "2024-11-20",
    industry: "All Industries",
    tags: ["GST", "Compliance"],
    impact: "Medium",
    description: "All GST-registered entities must now file e-Way bills within 24 hours of invoice generation.",
  },
  {
    id: 2,
    title: "FSSAI License Renewal Timeline Update",
    date: "2024-11-18",
    industry: "Food & Beverage",
    tags: ["FSSAI", "Licensing"],
    impact: "High",
    description: "Renewal process now requires additional food testing certifications before submission.",
  },
  {
    id: 3,
    title: "Labor Code Amendment - Working Hours",
    date: "2024-11-15",
    industry: "Manufacturing",
    tags: ["Labor", "Regulations"],
    impact: "Low",
    description: "Clarification on flexible working hours implementation for IT sector companies.",
  },
  {
    id: 4,
    title: "Fire Safety Code Update",
    date: "2024-11-12",
    industry: "All Industries",
    tags: ["Fire Safety", "Safety"],
    impact: "High",
    description: "New inspection frequency and equipment standards for commercial buildings.",
  },
]

export function RuleMonitor() {
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")

  const industries = Array.from(new Set(ruleUpdates.map((r) => r.industry)))

  const filteredRules =
    selectedIndustry === "All Industries"
      ? ruleUpdates
      : ruleUpdates.filter((r) => r.industry === selectedIndustry || r.industry === "All Industries")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Rule Change Monitor</h1>
        <p className="text-muted-foreground mt-1">Latest compliance rule updates and changes</p>
      </div>

      {/* Filter */}
      <Card className="border-border bg-card">
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            {["All Industries", ...industries].map((industry) => (
              <button
                key={industry}
                onClick={() => setSelectedIndustry(industry)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedIndustry === industry
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary"
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rules List */}
      <div className="space-y-4">
        {filteredRules.map((rule) => (
          <Card key={rule.id} className="border-border bg-card hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{rule.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{rule.date}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                    rule.impact === "High"
                      ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      : rule.impact === "Medium"
                        ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                        : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                  }`}
                >
                  {rule.impact} Impact
                </span>
              </div>

              <p className="text-sm text-foreground mb-4">{rule.description}</p>

              <div className="flex flex-wrap gap-2">
                {rule.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
