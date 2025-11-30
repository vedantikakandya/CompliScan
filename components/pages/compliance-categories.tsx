"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, AlertCircle, AlertTriangle } from "lucide-react"
import { useState, useEffect } from "react"
import { getComplianceCategories, type ComplianceCategory } from "@/lib/data-service"

export function ComplianceCategories() {
  const [categories, setCategories] = useState<ComplianceCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getComplianceCategories()
        setCategories(data)
      } catch (error) {
        console.error("Error fetching categories:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading compliance categories...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Compliance Categories</h1>
        <p className="text-muted-foreground mt-1">Overview of all compliance requirement categories</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Card key={cat.name} className="border-border bg-card hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                </div>
                {cat.status === "OK" && (
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                )}
                {cat.status === "Attention" && (
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                )}
                {cat.status === "Violations" && (
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                )}
              </div>

              <div className="space-y-3 mt-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-foreground">Progress</span>
                    <span className="text-xs text-muted-foreground">
                      {cat.completed}/{cat.requirements}
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(cat.completed / cat.requirements) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      cat.status === "OK"
                        ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                        : cat.status === "Attention"
                          ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                          : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                    }`}
                  >
                    {cat.status}
                  </span>
                  <span className="text-xs text-muted-foreground">Updated {cat.lastUpdated}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
