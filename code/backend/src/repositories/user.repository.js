// backend/src/repositories/user.repository.js
import { supabase } from "../config/supabase.js";

export const UserRepository = {
  //Get all users
  async getAllUsers() {
    const { data, error } = await supabase.from("user").select("*");
    if (error) throw new Error(error.message);
    return data;
  },

  //Get user by id
  async getUserById(userid) {
    const { data, error } = await supabase.from("user").select("userid, username, fullname, email, phonenumber, address, state, role, createdate, gender, date_of_birth").eq("userid", userid).single();
    if (error) return null;
    return data;
  },

  //Get user basic info
  async getUserBasicInfo(userid) {
    const { data, error } = await supabase.from("user").select("userid, username, email, role").eq("userid", userid).single();
    if (error) return null;
    return data;
  },

  //Update user
  async updateUser(userid, body) {
    const { data, error } = await supabase.from("user").update(body).eq("userid", userid).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  //Delete user
  async deleteUser(userid) {
    const { error } = await supabase.from("user").delete().eq("userid", userid);
    if (error) throw new Error(error.message);
    return { success: true };
  },

  //Find user by id
  async findById(userid) {
    const { data, error } = await supabase.from("user").select("*").eq("userid", userid).single();
    if (error) throw new Error(error.message);
    return data;
  },

  //Get favorite
  async getFavorites(userid, limit, offset) {
    // Đếm tổng favorites
    const { count, error: countError } = await supabase
      .from("userfavorite")
      .select("*", { count: "exact", head: true })
      .eq("userid", userid);

    if (countError) throw countError;

    // Lấy data có JOIN
    const { data, error } = await supabase
      .from("userfavorite")
      .select(`
          adddate,
          product:productid (
            productid,
            productname,
            productimage,
            productdescription,
            unit,
            unitamount,
            priceperunit,
            purchases,
            rate,
            rate_count,
            rate_sum
          )
      `)
      .eq("userid", userid)
      .order("adddate", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    console.log("count", count);
    console.log("totalpages", Math.ceil(count / limit));
    console.log("page", Math.floor(offset / limit) + 1);

    return {
      data: data.map(f => f.product),
      pagination: {
        page: Math.floor(offset / limit) + 1,
        limit,
        totalPages: Math.ceil(count / limit),
        totalItems: count
      }
    };
  },

};
