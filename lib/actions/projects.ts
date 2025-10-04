"use server"

import { getSupabaseServerClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function createProject(formData: FormData) {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Unauthorized" }
  }

  const name = formData.get("name") as string
  const description = formData.get("description") as string

  // For now, use a default organization ID (in production, get from user's org)
  const organizationId = "00000000-0000-0000-0000-000000000001"

  const { data, error } = await supabase
    .from("projects")
    .insert({
      name,
      description,
      organization_id: organizationId,
      created_by: user.id,
      status: "active",
    })
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/projects")
  return { data }
}

export async function updateProject(projectId: string, formData: FormData) {
  const supabase = await getSupabaseServerClient()

  const name = formData.get("name") as string
  const description = formData.get("description") as string
  const status = formData.get("status") as string

  const { data, error } = await supabase
    .from("projects")
    .update({
      name,
      description,
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", projectId)
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/projects")
  revalidatePath(`/dashboard/projects/${projectId}`)
  return { data }
}

export async function deleteProject(projectId: string) {
  const supabase = await getSupabaseServerClient()

  const { error } = await supabase.from("projects").delete().eq("id", projectId)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard/projects")
  return { success: true }
}
