"use server";

import { createClient } from "../utils/supabase/server";

export async function getRSVPs() {
  const supbase = await createClient();

  const { data, error } = await supbase.from("rsvps").select("*");
  if (error) {
    console.log("Error fetching RSVPs:", error);
    return { success: false, message: "Failed to fetch RSVP", error };
  }
  console.log(data, "data");
  return { success: true, data };
}
