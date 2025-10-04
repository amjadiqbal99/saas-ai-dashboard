import { getSupabaseServerClient } from "@/lib/supabase/server"
import { CreateProjectDialog } from "@/components/projects/create-project-dialog"
import { ProjectCard } from "@/components/projects/project-card"

export default async function ProjectsPage() {
  const supabase = await getSupabaseServerClient()

  // Fetch projects
  const { data: projects } = await supabase.from("projects").select("*").order("created_at", { ascending: false })

  // Fetch task counts for each project
  const projectsWithCounts = await Promise.all(
    (projects || []).map(async (project) => {
      const { count } = await supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("project_id", project.id)

      return { ...project, taskCount: count || 0 }
    }),
  )

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Projects</h1>
          <p className="mt-2 text-zinc-400">Manage and track all your projects in one place.</p>
        </div>
        <CreateProjectDialog />
      </div>

      {projectsWithCounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 p-12 text-center">
          <h3 className="mb-2 text-lg font-semibold text-white">No projects yet</h3>
          <p className="mb-6 text-sm text-zinc-400">Get started by creating your first project.</p>
          <CreateProjectDialog />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsWithCounts.map((project) => (
            <ProjectCard key={project.id} project={project} taskCount={project.taskCount} />
          ))}
        </div>
      )}
    </div>
  )
}
