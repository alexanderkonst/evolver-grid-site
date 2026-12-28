import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

async function requireUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!data.user) throw new Error("Not authenticated");
  return data.user.id;
}

export async function saveOutroAnswer(
  courseSlug: string,
  rating: number,
  words: string,
): Promise<void> {
  const userId = await requireUserId();
  const { error } = await supabase.from("course_outro_answers").upsert(
    {
      user_id: userId,
      course_slug: courseSlug,
      rating,
      words,
    },
    { onConflict: "user_id,course_slug" },
  );
  if (error) throw error;
}

export async function getOutroAnswer(
  courseSlug: string,
): Promise<Tables<"course_outro_answers"> | null> {
  const userId = await requireUserId();
  const { data, error } = await supabase
    .from("course_outro_answers")
    .select("*")
    .eq("user_id", userId)
    .eq("course_slug", courseSlug)
    .maybeSingle();
  if (error) throw error;
  return data;
}
