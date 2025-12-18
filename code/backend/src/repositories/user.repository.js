// backend/src/repositories/user.repository.js
import { supabase } from "../config/supabase.js";

export const UserRepository = {
  async getAllUsers() {
    const { data, error } = await supabase.from("User").select("*");
    if (error) throw new Error(error.message);
    return data;
  },

  async getUserById(id) {
    const { data, error } = await supabase.from("User").select("*").eq("UserID", id).single();
    if (error) return null;
    return data;
  },

  async updateUser(id, body) {
    const { data, error } = await supabase.from("User").update(body).eq("UserID", id).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async deleteUser(id) {
    const { error } = await supabase.from("User").delete().eq("UserID", id);
    if (error) throw new Error(error.message);
    return { success: true };
  },

  async findById(id) {
    const { data, error } = await supabase.from("User").select("*").eq("UserID", id).single();
    if (error) throw new Error(error.message);
    return data;
  },

};
