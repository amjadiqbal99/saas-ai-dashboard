import { getSupabaseServerClient } from "@/lib/supabase/server"
import { generateText } from "ai"

export async function POST(req: Request) {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return new Response("Unauthorized", { status: 401 })
  }

  // Fetch all projects and tasks
  const { data: projects } = await supabase.from("projects").select("*")
  const { data: tasks } = await supabase.from("tasks").select("*")

  const projectSummary = projects?.map((p) => `${p.name} (${p.status})`).join(", ")

  const tasksByStatus = {
    todo: tasks?.filter((t) => t.status === "todo").length || 0,
    in_progress: tasks?.filter((t) => t.status === "in_progress").length || 0,
    completed: tasks?.filter((t) => t.status === "completed").length || 0,
  }

  const tasksByPriority = {
    urgent: tasks?.filter((t) => t.priority === "urgent").length || 0,
    high: tasks?.filter((t) => t.priority === "high").length || 0,
    medium: tasks?.filter((t) => t.priority === "medium").length || 0,
    low: tasks?.filter((t) => t.priority === "low").length || 0,
  }

  const prompt = `Analyze this workspace and generate actionable insights:

Projects (${projects?.length || 0}): ${projectSummary}

Tasks by Status:
- To Do: ${tasksByStatus.todo}
- In Progress: ${tasksByStatus.in_progress}
- Completed: ${tasksByStatus.completed}

Tasks by Priority:
- Urgent: ${tasksByPriority.urgent}
- High: ${tasksByPriority.high}
- Medium: ${tasksByPriority.medium}
- Low: ${tasksByPriority.low}

Generate 5 specific, actionable insights about:
- Workload distribution
- Priority management
- Productivity patterns
- Potential bottlenecks
- Recommendations for improvement

Format as JSON array with objects containing: type (success/warning/info), title, description`

  const { text } = await generateText({
    model: "openai/gpt-4o-mini",
    prompt,
  })

  try {
    const insights = JSON.parse(text)
    return Response.json({ insights })
  } catch {
    return Response.json({
      insights: [
        {
          type: "info",
          title: "Analysis Complete",
          description: "Unable to parse insights. Please try again.",
        },
      ],
    })
  }
}
