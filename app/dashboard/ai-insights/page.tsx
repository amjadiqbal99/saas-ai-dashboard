import { WorkspaceInsights } from "@/components/ai/workspace-insights"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Brain, Target, Zap } from "lucide-react"

export default function AIInsightsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">AI Insights</h1>
        <p className="mt-2 text-zinc-400">
          Get intelligent recommendations and insights powered by AI to optimize your workflow.
        </p>
      </div>

      <div className="space-y-6">
        <WorkspaceInsights />

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10">
                  <Brain className="h-5 w-5 text-indigo-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Smart Analysis</CardTitle>
                  <CardDescription className="text-zinc-400">AI-powered insights</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-300">
                Our AI analyzes your projects, tasks, and team performance to provide actionable recommendations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                  <Target className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Goal Tracking</CardTitle>
                  <CardDescription className="text-zinc-400">Stay on target</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-300">
                Track progress towards your goals and get alerts when you're falling behind or exceeding expectations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                  <Zap className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Productivity Boost</CardTitle>
                  <CardDescription className="text-zinc-400">Work smarter</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-300">
                Identify bottlenecks, optimize workflows, and discover patterns to boost your team's productivity.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-zinc-800 bg-zinc-950">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-white">How AI Insights Work</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                1
              </div>
              <div>
                <h4 className="font-medium text-white">Data Collection</h4>
                <p className="mt-1 text-sm text-zinc-400">
                  We analyze your projects, tasks, priorities, and completion patterns.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                2
              </div>
              <div>
                <h4 className="font-medium text-white">AI Analysis</h4>
                <p className="mt-1 text-sm text-zinc-400">
                  Our AI models identify patterns, bottlenecks, and opportunities for improvement.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                3
              </div>
              <div>
                <h4 className="font-medium text-white">Actionable Recommendations</h4>
                <p className="mt-1 text-sm text-zinc-400">
                  Receive specific, actionable insights to optimize your workflow and boost productivity.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
