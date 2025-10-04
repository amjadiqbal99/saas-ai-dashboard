import { getSupabaseServerClient } from "@/lib/supabase/server"
import { streamText } from "ai"

export async function POST(req: Request) {
  const { messages } = await req.json()
  const supabase = await getSupabaseServerClient()

  // Get user context
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return new Response("Unauthorized", { status: 401 })
  }

  // Fetch user's projects and tasks for RAG context
  const { data: projects } = await supabase.from("projects").select("*").limit(10)

  const { data: tasks } = await supabase.from("tasks").select("*").limit(50)

  // Build context for RAG
  const projectContext = projects
    ?.map((p) => `Project: ${p.name} (Status: ${p.status}) - ${p.description || "No description"}`)
    .join("\n")

  const taskContext = tasks
    ?.map((t) => `Task: ${t.title} (Status: ${t.status}, Priority: ${t.priority}) - ${t.description || ""}`)
    .join("\n")

  const systemPrompt = `You are an AI assistant for a project management dashboard. You have access to the user's projects and tasks.

Current Projects:
${projectContext || "No projects found"}

Current Tasks:
${taskContext || "No tasks found"}

Help the user by:
- Answering questions about their projects and tasks
- Providing insights and recommendations
- Suggesting task prioritization
- Identifying bottlenecks or overdue items
- Offering productivity tips

Be concise, helpful, and actionable in your responses.`

  const result = await streamText({
    model: "openai/gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      ...messages,
    ],
  })

  return result.toDataStreamResponse()
}
