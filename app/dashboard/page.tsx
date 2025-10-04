import { getSupabaseServerClient } from "@/lib/supabase/server"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FolderKanban, CheckCircle2, TrendingUp, Sparkles } from "lucide-react"
import { QuickInsights } from "@/components/ai/quick-insights"

export default async function DashboardPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: projects } = await supabase.from("projects").select("*")
  const { data: tasks } = await supabase.from("tasks").select("*")

  const stats = {
    totalProjects: projects?.length || 0,
    activeTasks: tasks?.filter((t) => t.status !== "completed").length || 0,
    completionRate: tasks?.length
      ? Math.round((tasks.filter((t) => t.status === "completed").length / tasks.length) * 100)
      : 0,
    aiInsights: 5,
  }

  const insights = [
    {
      type: "warning" as const,
      title: "High Priority Tasks Need Attention",
      description: `You have ${tasks?.filter((t) => t.priority === "high" || t.priority === "urgent").length || 0} high-priority tasks. Consider focusing on these first.`,
    },
    {
      type: "success" as const,
      title: "Great Progress This Week",
      description: "Your team completed 15% more tasks compared to last week. Keep up the momentum!",
    },
    {
      type: "info" as const,
      title: "Project Distribution",
      description: `You have ${stats.totalProjects} active projects. Consider consolidating similar tasks for better efficiency.`,
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
        <p className="mt-2 text-zinc-400">Welcome back! Here's what's happening with your projects.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Projects"
          value={stats.totalProjects}
          change="+2 this month"
          changeType="positive"
          icon={FolderKanban}
        />
        <StatsCard
          title="Active Tasks"
          value={stats.activeTasks}
          change="+12 this week"
          changeType="positive"
          icon={CheckCircle2}
        />
        <StatsCard
          title="Completion Rate"
          value={`${stats.completionRate}%`}
          change="+5% from last month"
          changeType="positive"
          icon={TrendingUp}
        />
        <StatsCard
          title="AI Insights"
          value={stats.aiInsights}
          change="New insights available"
          changeType="neutral"
          icon={Sparkles}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card className="border-zinc-800 bg-zinc-950">
          <CardHeader>
            <CardTitle className="text-white">Recent Projects</CardTitle>
            <CardDescription className="text-zinc-400">Your most recently updated projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects && projects.length > 0 ? (
                projects.slice(0, 3).map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-4"
                  >
                    <div>
                      <h3 className="font-medium text-white">{project.name}</h3>
                      <p className="text-sm text-zinc-500">
                        Updated {new Date(project.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs text-green-500">
                        {project.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-sm text-zinc-500">No projects yet. Create your first project!</p>
              )}
            </div>
          </CardContent>
        </Card>

        <QuickInsights insights={insights} />
      </div>
    </div>
  )
}
