"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"
import { AlertCircle, CheckCircle, Clock, TrendingUp } from "lucide-react"
import { useState, useEffect } from "react"
import { getComplianceData, type ComplianceData } from "@/lib/compliance-service"

const chartData = [
  { month: "Jan", compliance: 75 },
  { month: "Feb", compliance: 78 },
  { month: "Mar", compliance: 82 },
  { month: "Apr", compliance: 79 },
  { month: "May", compliance: 85 },
  { month: "Jun", compliance: 82 },
]

export function Dashboard() {
  const [data, setData] = useState<ComplianceData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const complianceData = await getComplianceData()
        setData(complianceData)
      } catch (error) {
        console.error("Error fetching compliance data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading compliance data...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return <div>Error loading compliance data</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back. Here's your compliance overview.</p>
      </div>

      {/* Compliance Score */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Overall Compliance Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-5xl font-bold text-primary">{data.overallScore}</div>
              <p className="text-muted-foreground text-sm mt-2">
                {data.overallScore >= 80 ? "Your organization is well-compliant" : "Requires attention"}
              </p>
            </div>
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">+3% this month</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.categories.map((cat) => (
          <Card key={cat.name} className="border-border bg-card hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-semibold text-foreground">{cat.name}</p>
                  <p
                    className={`text-xs font-medium ${cat.status === "OK" ? "text-green-600 dark:text-green-400" : cat.status === "Attention" ? "text-yellow-600 dark:text-yellow-400" : "text-red-600 dark:text-red-400"}`}
                  >
                    {cat.status}
                  </p>
                </div>
                {cat.status === "OK" ? (
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : cat.status === "Attention" ? (
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                )}
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${cat.score}%`, backgroundColor: cat.color }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{cat.score}% compliant</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance Trend */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Compliance Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCompliance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                />
                <Area
                  type="monotone"
                  dataKey="compliance"
                  stroke="var(--color-primary)"
                  fillOpacity={1}
                  fill="url(#colorCompliance)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.timeline.map((item) => {
                const colorMap: { [key: string]: string } = {
                  High: "text-red-500",
                  Medium: "text-yellow-500",
                  Low: "text-blue-500",
                }
                return (
                  <div key={item.id} className="flex items-start gap-4 pb-4 border-b border-border last:border-0">
                    <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${colorMap[item.priority]}`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground">{item.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">{item.dueDate}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded bg-secondary text-foreground`}>
                      {item.priority}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Violations */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Recent Violations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.recentViolations.map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{v.rule}</p>
                  <p className="text-xs text-muted-foreground mt-1">Status: {v.status}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    v.severity === "Critical"
                      ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      : v.severity === "High"
                        ? "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
                        : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                  }`}
                >
                  {v.severity}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
