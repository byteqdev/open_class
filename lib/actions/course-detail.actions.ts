import { createClient } from "@/lib/supabase/server";

export async function getCourseBySlug(
  slug: string
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("courses")
    .select(`
      *,
      categories (
        name
      )
    `)
    .eq("slug", slug)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}