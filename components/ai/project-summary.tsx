"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Loader2 } from "lucide-react"

interface ProjectSummaryProps {
  projectId: string
}

export function ProjectSummary({ projectId }: ProjectSummaryProps) {
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState<{
    summary: string
    insights: string[]
    recommendations: string[]
  } | null>(null)

  async function generateSummary() {
    setLoading(true)
    try {
      const response = await fetch("/api/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId }),
      })
      const data = await response.json()
      setSummary(data)
    } catch (error) {
      console.error("Failed to generate summary:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-white">AI Project Summary</CardTitle>
            </div>
            <CardDescription className="text-zinc-400">Get intelligent insights about this project</CardDescription>
          </div>
          <Button onClick={generateSummary} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Summary
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      {summary && (
        <CardContent className="space-y-4">
          <div>
            <h4 className="mb-2 font-semibold text-white">Summary</h4>
            <p className="text-sm leading-relaxed text-zinc-300">{summary.summary}</p>
          </div>

          {summary.insights && summary.insights.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold text-white">Key Insights</h4>
              <ul className="space-y-2">
                {summary.insights.map((insight, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {summary.recommendations && summary.recommendations.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold text-white">Recommendations</h4>
              <ul className="space-y-2">
                {summary.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-zinc-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  )
}
