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
    const { data, error, count } = await supabase
      .from("favorite")
      .select(
        `
        adddate,
        product:productid (
          productid,
          productname,
          productimage,
          productdescription,
          unit,
          unitamount,
          priceperunit,
          
        )
      `,
        { count: "exact" }
      )
      .eq("userid", userId)
      .order("adddate", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return {
      data: data.map(f => f.product),
      pagination: {
        total: count,
        totalPages: Math.ceil(count / limit),
        limit,
        offset,
      },
    };
  },

};
