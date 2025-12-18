//auth.repository.js
import { supabase } from "../config/supabase.js";

export const AuthRepository = {
  async findUserByEmail(email) {
    const { data, error } = await supabase
      .from("User")
      .select("*")
      .eq("Email", email)
      .single();
    return { data, error };
  },

  async createUser(user) {
    const { data, error } = await supabase
      .from("User")
      .insert(user)
      .select()
      .single();
    return { data, error };
  },
};
