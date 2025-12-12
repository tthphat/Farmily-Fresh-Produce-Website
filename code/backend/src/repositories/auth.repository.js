import { supabase } from "../config/supabase.js";

export const AuthRepository = {
  async findByEmail(email) {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error) return null;
    return data;
  },

  async create(user) {
    const { data, error } = await supabase.from("users").insert(user).select();

    if (error) throw new Error(error.message);
    return data[0];
  }
};
