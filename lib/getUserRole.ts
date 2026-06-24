import { supabase } from "./supabase";

export async function getUserRole(
  email: string
) {
  const { data, error } =
    await supabase
      .from("users")
      .select("role")
      .eq("email", email)
      .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data.role;
}