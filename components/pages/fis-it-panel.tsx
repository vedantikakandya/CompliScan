"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Circle } from "lucide-react"
import { useState } from "react"

const industries = {
  Manufacturing: [
    { id: 1, item: "Workplace Safety Standards (OSHA)", completed: true },
    { id: 2, item: "Environmental Compliance Certificate", completed: false },
    { id: 3, item: "Machinery Inspection Report", completed: false },
    { id: 4, item: "Hazardous Material Documentation", completed: true },
  ],
  "Food & Beverage": [
    { id: 5, item: "FSSAI License", completed: true },
    { id: 6, item: "Food Testing Certifications", completed: true },
    { id: 7, item: "Storage Facility Inspection", completed: false },
    { id: 8, item: "Employee Health Certificates", completed: false },
  ],
  Retail: [
    { id: 9, item: "Business Registration", completed: true },
    { id: 10, item: "Sales Tax License", completed: true },
    { id: 11, item: "Store Safety Compliance", completed: false },
    { id: 12, item: "Consumer Protection Policy", completed: false },
  ],
}

export function FisItPanel() {
  const [selectedIndustry, setSelectedIndustry] = useState("Manufacturing")

  const industryOptions = Object.keys(industries)
  const checklist = industries[selectedIndustry as keyof typeof industries]
  const completedCount = checklist.filter((item) => item.completed).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">FIS-IT Panel</h1>
        <p className="text-muted-foreground mt-1">Industry-specific compliance checklist</p>
      </div>

      {/* Industry Selection */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Select Industry Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {industryOptions.map((industry) => (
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

      {/* Checklist */}
      <Card className="border-border bg-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{selectedIndustry} Compliance Checklist</CardTitle>
            <span className="text-sm font-semibold text-muted-foreground">
              {completedCount}/{checklist.length} completed
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {checklist.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex-shrink-0">
                  {item.completed ? (
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <p
                  className={`font-medium ${item.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                >
                  {item.item}
                </p>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Overall Progress</span>
              <span className="text-sm text-muted-foreground">
                {Math.round((completedCount / checklist.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-3">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${(completedCount / checklist.length) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
