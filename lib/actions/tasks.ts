"use server"

import { getSupabaseServerClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function createTask(projectId: string, formData: FormData) {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Unauthorized" }
  }

  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const priority = formData.get("priority") as string
  const dueDate = formData.get("dueDate") as string

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      project_id: projectId,
      title,
      description,
      priority,
      due_date: dueDate || null,
      created_by: user.id,
      status: "todo",
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath(`/dashboard/projects/${projectId}`)
  return { data }
}

export async function updateTask(taskId: string, formData: FormData) {
  const supabase = await getSupabaseServerClient()

  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const status = formData.get("status") as string
  const priority = formData.get("priority") as string

  const { data, error } = await supabase
    .from("tasks")
    .update({
      title,
      description,
      status,
      priority,
      updated_at: new Date().toISOString(),
    })
    .eq("id", taskId)
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/projects")
  return { data }
}

export async function updateTaskStatus(taskId: string, status: string) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("tasks")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", taskId)
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/projects")
  return { data }
}

export async function deleteTask(taskId: string) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("tasks").delete().eq("id", taskId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/projects")
  return { success: true }
}
