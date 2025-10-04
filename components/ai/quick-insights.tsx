"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"

interface QuickInsightsProps {
  insights: {
    type: "success" | "warning" | "info"
    title: string
    description: string
  }[]
}

export function QuickInsights({ insights }: QuickInsightsProps) {
  const iconMap = {
    success: CheckCircle2,
    warning: AlertCircle,
    info: TrendingUp,
  }

  const colorMap = {
    success: "text-green-500 bg-green-500/10",
    warning: "text-orange-500 bg-orange-500/10",
    info: "text-blue-500 bg-blue-500/10",
  }

  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-500" />
          <CardTitle className="text-white">Quick Insights</CardTitle>
        </div>
        <CardDescription className="text-zinc-400">AI-powered recommendations for your workflow</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {insights.map((insight, index) => {
            const Icon = iconMap[insight.type]
            return (
              <div key={index} className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${colorMap[insight.type]}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-white">{insight.title}</h4>
                  <p className="mt-1 text-sm text-zinc-400">{insight.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
