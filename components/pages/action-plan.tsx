"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Circle } from "lucide-react"
import { useState, useEffect } from "react"
import { getActionPlan } from "@/lib/data-service"

interface ActionPlanData {
  quarter: string
  actions: Array<{
    id: string
    title: string
    priority: string
    completed: boolean
    dueDate: string
  }>
}

export function ActionPlan() {
  const [plans, setPlans] = useState<ActionPlanData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await getActionPlan()
        setPlans(data)
      } catch (error) {
        console.error("Error fetching action plans:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPlans()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading action plans...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Action Plan & Roadmap</h1>
        <p className="text-muted-foreground mt-1">Quarterly compliance action items and milestones</p>
      </div>

      <div className="space-y-6">
        {plans.map((plan) => (
          <Card key={plan.quarter} className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg">{plan.quarter}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {plan.actions.map((action) => (
                  <div
                    key={action.id}
                    className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="mt-1 flex-shrink-0">
                      {action.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`font-medium ${action.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                      >
                        {action.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Due: {action.dueDate}</p>
                    </div>

                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                        action.priority === "High"
                          ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                          : action.priority === "Medium"
                            ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                            : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                      }`}
                    >
                      {action.priority}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
