import { getSupabaseServerClient } from "@/lib/supabase/server"
import { generateText } from "ai"

export async function POST(req: Request) {
  const { projectId } = await req.json()
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return new Response("Unauthorized", { status: 401 })
  }

  // Fetch project details
  const { data: project } = await supabase.from("projects").select("*").eq("id", projectId).single()

  if (!project) {
    return new Response("Project not found", { status: 404 })
  }

  // Fetch tasks for this project
  const { data: tasks } = await supabase.from("tasks").select("*").eq("project_id", projectId)

  const taskSummary = tasks?.map((t) => `- ${t.title} (${t.status}, ${t.priority} priority)`).join("\n")

  const prompt = `Analyze this project and provide a concise summary with insights:

Project: ${project.name}
Description: ${project.description || "No description"}
Status: ${project.status}

Tasks (${tasks?.length || 0} total):
${taskSummary || "No tasks"}

Provide:
1. A brief project summary (2-3 sentences)
2. Key insights about progress and bottlenecks
3. Actionable recommendations (2-3 items)

Format as JSON with keys: summary, insights, recommendations (array)`

  const { text } = await generateText({
    model: "openai/gpt-4o-mini",
    prompt,
  })

  try {
    const analysis = JSON.parse(text)
    return Response.json(analysis)
  } catch {
    return Response.json({
      summary: text,
      insights: [],
      recommendations: [],
    })
  }
}
