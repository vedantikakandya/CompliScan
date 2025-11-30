"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { AlertCircle, Calendar } from "lucide-react"

const riskData = [
  { day: "Day 1", risk: 18 },
  { day: "Day 15", risk: 22 },
  { day: "Day 30", risk: 28 },
  { day: "Day 45", risk: 35 },
  { day: "Day 60", risk: 32 },
  { day: "Day 75", risk: 38 },
  { day: "Day 90", risk: 42 },
]

const expiryData = [
  { month: "Nov", count: 0 },
  { month: "Dec", count: 2 },
  { month: "Jan", count: 1 },
  { month: "Feb", count: 3 },
  { month: "Mar", count: 1 },
  { month: "Apr", count: 2 },
]

const predictions = [
  { title: "FSSAI License Expiry", date: "2024-12-15", risk: "High", action: "Initiate renewal process" },
  { title: "Labor Audit Due", date: "2024-12-30", risk: "Medium", action: "Prepare documentation" },
  { title: "GST Return Late Filing", date: "2025-01-15", risk: "Medium", action: "Schedule filing" },
]

export function RiskForecast() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Risk Forecast</h1>
        <p className="text-muted-foreground mt-1">90-day compliance risk prediction and expiry timeline</p>
      </div>

      {/* Risk Trend */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">90-Day Risk Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
              />
              <Line
                type="monotone"
                dataKey="risk"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-2)", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* License Expiry Visualization */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">License Expiry Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={expiryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
              />
              <Bar dataKey="count" fill="var(--color-chart-3)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Predicted Violations */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Predicted Violations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {predictions.map((pred, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg border border-border bg-secondary/50">
                <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{pred.title}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Calendar className="w-3 h-3" />
                    <span>{pred.date}</span>
                  </div>
                  <p className="text-sm text-foreground mt-2">{pred.action}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                    pred.risk === "High"
                      ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                  }`}
                >
                  {pred.risk}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
