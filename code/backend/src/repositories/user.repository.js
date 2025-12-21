// backend/src/repositories/user.repository.js
import { supabase } from "../config/supabase.js";

export const UserRepository = {
  async getAllUsers() {
    const { data, error } = await supabase.from("user").select("*");
    if (error) throw new Error(error.message);
    return data;
  },

  async getUserById(userid) {
    const { data, error } = await supabase.from("user").select("userid, username, fullname, email, phonenumber, address, state, role, createdate, gender, date_of_birth").eq("userid", userid).single();
    if (error) return null;
    return data;
  },

  async getUserBasicInfo(userid) {
    const { data, error } = await supabase.from("user").select("userid, username, email, role").eq("userid", userid).single();
    if (error) return null;
    return data;
  },

  async updateUser(userid, body) {
    const { data, error } = await supabase.from("user").update(body).eq("userid", userid).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async deleteUser(userid) {
    const { error } = await supabase.from("user").delete().eq("userid", userid);
    if (error) throw new Error(error.message);
    return { success: true };
  },

  async findById(userid) {
    const { data, error } = await supabase.from("user").select("*").eq("userid", userid).single();
    if (error) throw new Error(error.message);
    return data;
  },

};
