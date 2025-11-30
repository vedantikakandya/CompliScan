"use client"

import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle, AlertTriangle, Info } from "lucide-react"
import { useState, useEffect } from "react"
import { getViolations, type Violation } from "@/lib/data-service"

export function ViolationsPanel() {
  const [violations, setViolations] = useState<Violation[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchViolations = async () => {
      try {
        const data = await getViolations()
        setViolations(data)
      } catch (error) {
        console.error("Error fetching violations:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchViolations()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading violations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Violations Panel</h1>
        <p className="text-muted-foreground mt-1">Manage and resolve compliance violations</p>
      </div>

      {violations.length === 0 ? (
        <Card className="border-border bg-card">
          <CardContent className="pt-12 pb-12 text-center">
            <p className="text-muted-foreground">No violations found. Great compliance status!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {violations.map((violation) => (
            <Card
              key={violation.id}
              className="border-border bg-card cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setExpandedId(expandedId === violation.id ? null : violation.id)}
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  {violation.severity === "Critical" && (
                    <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                  {violation.severity === "High" && (
                    <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                  )}
                  {violation.severity === "Medium" && (
                    <Info className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{violation.title}</h3>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                          violation.severity === "Critical"
                            ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                            : violation.severity === "High"
                              ? "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
                              : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                        }`}
                      >
                        {violation.severity}
                      </span>
                    </div>

                    <div className="flex gap-4 text-xs text-muted-foreground mb-2">
                      <span className="font-medium">{violation.category}</span>
                      <span>{violation.rule}</span>
                    </div>

                    <p className="text-sm text-foreground">{violation.description}</p>
                  </div>
                </div>

                {expandedId === violation.id && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="font-semibold text-foreground mb-3">Resolution Steps</h4>
                    <ol className="space-y-2">
                      <li className="flex gap-3 text-sm text-foreground">
                        <span className="font-semibold text-primary min-w-[20px]">1.</span>
                        <span>Review the violation details above</span>
                      </li>
                      <li className="flex gap-3 text-sm text-foreground">
                        <span className="font-semibold text-primary min-w-[20px]">2.</span>
                        <span>Check applicable regulations and rules</span>
                      </li>
                      <li className="flex gap-3 text-sm text-foreground">
                        <span className="font-semibold text-primary min-w-[20px]">3.</span>
                        <span>Take corrective action and document</span>
                      </li>
                      <li className="flex gap-3 text-sm text-foreground">
                        <span className="font-semibold text-primary min-w-[20px]">4.</span>
                        <span>Upload evidence to resolve violation</span>
                      </li>
                    </ol>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
