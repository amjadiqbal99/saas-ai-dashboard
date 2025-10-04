"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Flag } from "lucide-react"
import { updateTaskStatus } from "@/lib/actions/tasks"

interface TaskCardProps {
  task: {
    id: string
    title: string
    description: string | null
    status: string
    priority: string
    due_date: string | null
  }
}

export function TaskCard({ task }: TaskCardProps) {
  const router = useRouter()
  const [checked, setChecked] = useState(task.status === "completed")

  const priorityColors = {
    low: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
    medium: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    urgent: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  async function handleStatusChange(checked: boolean) {
    setChecked(checked)
    const newStatus = checked ? "completed" : "todo"
    await updateTaskStatus(task.id, newStatus)
    router.refresh()
  }

  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Checkbox
            checked={checked}
            onCheckedChange={handleStatusChange}
            className="mt-1 border-zinc-700 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
          />
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className={`font-medium text-white ${checked ? "line-through opacity-50" : ""}`}>{task.title}</h3>
              <Badge className={priorityColors[task.priority as keyof typeof priorityColors]}>
                <Flag className="mr-1 h-3 w-3" />
                {task.priority}
              </Badge>
            </div>
            {task.description && (
              <p className={`mt-1 text-sm text-zinc-400 ${checked ? "line-through opacity-50" : ""}`}>
                {task.description}
              </p>
            )}
            {task.due_date && (
              <div className="mt-2 flex items-center gap-1 text-xs text-zinc-500">
                <Calendar className="h-3 w-3" />
                Due {new Date(task.due_date).toLocaleDateString()}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
