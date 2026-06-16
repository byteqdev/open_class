import { createClient } from "@/lib/supabase/server";

export async function getTestimonials() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("testimonials")
    .select("*");

  return data || [];
}