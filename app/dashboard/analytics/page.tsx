import { TaskCompletionChart } from "@/components/analytics/task-completion-chart"
import { ProjectStatusChart } from "@/components/analytics/project-status-chart"
import { TaskPriorityChart } from "@/components/analytics/task-priority-chart"
import { TeamPerformanceChart } from "@/components/analytics/team-performance-chart"
import { MetricCard } from "@/components/analytics/metric-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, Clock, Target } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Analytics</h1>
        <p className="mt-2 text-zinc-400">Track performance metrics and insights across your projects.</p>
      </div>

      <div className="space-y-8">
        {/* Key Metrics */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard title="Completion Rate" value="78" change={5} suffix="%" />
          <MetricCard title="Avg. Task Duration" value="3.2" change={-8} suffix="days" />
          <MetricCard title="Team Velocity" value="42" change={12} suffix="tasks/week" />
          <MetricCard title="On-Time Delivery" value="85" change={3} suffix="%" />
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          <TaskCompletionChart />
          <ProjectStatusChart />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <TaskPriorityChart />
          <TeamPerformanceChart />
        </div>

        {/* Additional Insights */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Productivity Trend</CardTitle>
                  <CardDescription className="text-zinc-400">Last 30 days</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">+15%</p>
              <p className="mt-1 text-sm text-zinc-400">Team productivity is increasing steadily</p>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                  <Users className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Active Members</CardTitle>
                  <CardDescription className="text-zinc-400">Contributing this week</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">8 / 10</p>
              <p className="mt-1 text-sm text-zinc-400">80% team engagement rate</p>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-950">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                  <Clock className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Overdue Tasks</CardTitle>
                  <CardDescription className="text-zinc-400">Requires attention</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">3</p>
              <p className="mt-1 text-sm text-zinc-400">Down from 7 last week</p>
            </CardContent>
          </Card>
        </div>

        {/* AI-Generated Insights */}
        <Card className="border-zinc-800 bg-zinc-950">
          <CardHeader>
            <CardTitle className="text-white">AI-Generated Insights</CardTitle>
            <CardDescription className="text-zinc-400">
              Smart recommendations based on your team's performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/10">
                  <Target className="h-4 w-4 text-indigo-500" />
                </div>
                <div>
                  <h4 className="font-medium text-white">High Priority Tasks Increasing</h4>
                  <p className="mt-1 text-sm text-zinc-400">
                    You have 9 high-priority tasks. Consider redistributing workload to maintain team velocity.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/10">
                  <TrendingUp className="h-4 w-4 text-indigo-500" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Completion Rate Improving</h4>
                  <p className="mt-1 text-sm text-zinc-400">
                    Your team's completion rate has improved by 5% this month. Keep up the great work!
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/10">
                  <Clock className="h-4 w-4 text-indigo-500" />
                </div>
                <div>
                  <h4 className="font-medium text-white">Task Duration Optimization</h4>
                  <p className="mt-1 text-sm text-zinc-400">
                    Average task duration decreased by 8%. Consider documenting successful workflows.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
