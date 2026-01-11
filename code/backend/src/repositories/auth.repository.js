//auth.repository.js
import { supabase } from "../config/supabase.js";

export const AuthRepository = {
  async findUserByEmail(email) {
    const { data, error } = await supabase
      .from("user")
      .select("*")
      .eq("email", email)
      .single();
    return { data, error };
  },

  async createUser(user) {
    const { data, error } = await supabase
      .from("user")
      .insert(user)
      .select()
      .single();
    return { data, error };
  },

  async checkExistedUser(email) {
    const { data, error } = await supabase
      .from("user")
      .select("*")
      .eq("email", email)
      .single();
    return { data, error };
  },

};
