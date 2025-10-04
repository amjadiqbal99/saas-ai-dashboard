import { getSupabaseServerClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { CreateTaskDialog } from "@/components/projects/create-task-dialog"
import { TaskCard } from "@/components/projects/task-card"
import { ProjectSummary } from "@/components/ai/project-summary"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const supabase = await getSupabaseServerClient()

  const { data: project } = await supabase.from("projects").select("*").eq("id", params.id).single()

  if (!project) {
    notFound()
  }

  const { data: tasks } = await supabase
    .from("tasks")
    .select("*")
    .eq("project_id", params.id)
    .order("created_at", { ascending: false })

  const statusColors = {
    active: "bg-green-500/10 text-green-500 border-green-500/20",
    completed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    archived: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
  }

  const tasksByStatus = {
    todo: tasks?.filter((t) => t.status === "todo") || [],
    in_progress: tasks?.filter((t) => t.status === "in_progress") || [],
    completed: tasks?.filter((t) => t.status === "completed") || [],
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4 text-zinc-400 hover:text-white">
          <Link href="/dashboard/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>
        </Button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-white">{project.name}</h1>
              <Badge className={statusColors[project.status as keyof typeof statusColors]}>{project.status}</Badge>
            </div>
            <p className="mt-2 text-zinc-400">{project.description || "No description"}</p>
          </div>
          <CreateTaskDialog projectId={params.id} />
        </div>
      </div>

      <div className="mb-6">
        <ProjectSummary projectId={params.id} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div>
          <h2 className="mb-4 text-lg font-semibold text-white">To Do ({tasksByStatus.todo.length})</h2>
          <div className="space-y-3">
            {tasksByStatus.todo.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
            {tasksByStatus.todo.length === 0 && (
              <p className="rounded-lg border border-dashed border-zinc-800 p-4 text-center text-sm text-zinc-500">
                No tasks
              </p>
            )}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold text-white">In Progress ({tasksByStatus.in_progress.length})</h2>
          <div className="space-y-3">
            {tasksByStatus.in_progress.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
            {tasksByStatus.in_progress.length === 0 && (
              <p className="rounded-lg border border-dashed border-zinc-800 p-4 text-center text-sm text-zinc-500">
                No tasks
              </p>
            )}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold text-white">Completed ({tasksByStatus.completed.length})</h2>
          <div className="space-y-3">
            {tasksByStatus.completed.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
            {tasksByStatus.completed.length === 0 && (
              <p className="rounded-lg border border-dashed border-zinc-800 p-4 text-center text-sm text-zinc-500">
                No tasks
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
