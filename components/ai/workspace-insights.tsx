"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Loader2, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"

export function WorkspaceInsights() {
  const [loading, setLoading] = useState(false)
  const [insights, setInsights] = useState<
    {
      type: "success" | "warning" | "info"
      title: string
      description: string
    }[]
  >([])

  async function generateInsights() {
    setLoading(true)
    try {
      const response = await fetch("/api/generate-insights", {
        method: "POST",
      })
      const data = await response.json()
      setInsights(data.insights)
    } catch (error) {
      console.error("Failed to generate insights:", error)
    } finally {
      setLoading(false)
    }
  }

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
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-white">AI Workspace Insights</CardTitle>
            </div>
            <CardDescription className="text-zinc-400">
              Get personalized recommendations for your entire workspace
            </CardDescription>
          </div>
          <Button
            onClick={generateInsights}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Insights
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      {insights.length > 0 && (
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
      )}
    </Card>
  )
}
