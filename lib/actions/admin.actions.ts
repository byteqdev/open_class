"use server";

import { createClient } from "@/lib/supabase/server";

/* =========================================
   TOTAL STUDENTS
========================================= */
export async function getTotalStudents() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("profiles")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("role", "student");

  if (error) {
    console.log(error);
    return 0;
  }

  return count || 0;
}

/* =========================================
   TOTAL INSTRUCTORS
========================================= */
export async function getTotalInstructors() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("profiles")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("role", "instructor");

  if (error) {
    console.log(error);
    return 0;
  }

  return count || 0;
}

/* =========================================
   TOTAL COURSES
========================================= */
export async function getTotalCourses() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("courses")
    .select("*", {
      count: "exact",
      head: true,
    });

  if (error) {
    console.log(error);
    return 0;
  }

  return count || 0;
}

/* =========================================
   TOTAL REVENUE
========================================= */
export async function getTotalRevenue() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("payments")
    .select("amount")
    .eq("status", "completed");

  if (error) {
    console.log(error);
    return 0;
  }

  const total =
    data?.reduce(
      (sum, item) => sum + Number(item.amount),
      0
    ) || 0;

  return total;
}

/* =========================================
   RECENT STUDENTS
========================================= */
export async function getRecentStudents() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "student")
    .order("created_at", {
      ascending: false,
    })
    .limit(5);

  if (error) {
    console.log(error);
    return [];
  }

  return data;
}

/* =========================================
   TOP COURSES
========================================= */
export async function getTopCourses() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", {
      ascending: false,
    })
    .limit(5);

  if (error) {
    console.log(error);
    return [];
  }

  return data;
}