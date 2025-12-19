// backend/src/repositories/user.repository.js
import { supabase } from "../config/supabase.js";

export const UserRepository = {
  async getAllUsers() {
    const { data, error } = await supabase.from("user").select("*");
    if (error) throw new Error(error.message);
    return data;
  },

  async getUserById(id) {
    const { data, error } = await supabase.from("user").select("userid, username, fullname, email, phonenumber, address, state, role, createdate, gender, date_of_birth").eq("userid", id).single();
    if (error) return null;
    return data;
  },

  async getUserBasicInfo(token) {
    const { data, error } = await supabase.from("user").select("userid, username, email, role").eq("userid", id).single();
    if (error) return null;
    return data;
  },

  async updateUser(id, body) {
    const { data, error } = await supabase.from("user").update(body).eq("userid", id).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async deleteUser(id) {
    const { error } = await supabase.from("user").delete().eq("userid", id);
    if (error) throw new Error(error.message);
    return { success: true };
  },

  async findById(id) {
    const { data, error } = await supabase.from("user").select("*").eq("userid", id).single();
    if (error) throw new Error(error.message);
    return data;
  },

};
