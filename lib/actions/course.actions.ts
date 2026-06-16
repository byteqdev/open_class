import { createClient } from "@/lib/supabase/server";

/* =========================================
   GET ALL COURSES
========================================= */
export async function getCourses() {

  const supabase =
    await createClient();

  const { data, error } =
    await supabase
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("created_at", {
        ascending: false,
      });

  if (error) {
    console.error(
      "GET COURSES ERROR:",
      error
    );

    return [];
  }

  return data || [];
}

/* =========================================
   GET POPULAR COURSES (LIMITED)
========================================= */
export async function getPopularCourses() {

  const supabase =
    await createClient();

  const { data, error } =
    await supabase
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("created_at", {
        ascending: false,
      })
      .limit(3);

  if (error) {
    console.error(
      "POPULAR COURSES ERROR:",
      error
    );

    return [];
  }

  return data || [];
}

/* =========================================
   GET SINGLE COURSE BY SLUG
========================================= */
export async function getCourseBySlug(
  slug: string
) {

  const supabase =
    await createClient();

  const { data, error } =
    await supabase
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .single();

  if (error) {
    console.error(
      "COURSE BY SLUG ERROR:",
      error
    );

    return null;
  }

  return data;
}