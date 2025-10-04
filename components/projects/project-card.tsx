import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FolderKanban, Clock } from "lucide-react"

interface ProjectCardProps {
  project: {
    id: string
    name: string
    description: string | null
    status: string
    created_at: string
  }
  taskCount?: number
}

export function ProjectCard({ project, taskCount = 0 }: ProjectCardProps) {
  const statusColors = {
    active: "bg-green-500/10 text-green-500 border-green-500/20",
    completed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    archived: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
  }

  return (
    <Link href={`/dashboard/projects/${project.id}`}>
      <Card className="border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-700 hover:bg-zinc-900">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10">
                <FolderKanban className="h-5 w-5 text-indigo-500" />
              </div>
              <div>
                <CardTitle className="text-white">{project.name}</CardTitle>
                <CardDescription className="text-zinc-500">{taskCount} tasks</CardDescription>
              </div>
            </div>
            <Badge className={statusColors[project.status as keyof typeof statusColors] || statusColors.active}>
              {project.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-zinc-400">{project.description || "No description"}</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
            <Clock className="h-3 w-3" />
            Created {new Date(project.created_at).toLocaleDateString()}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
