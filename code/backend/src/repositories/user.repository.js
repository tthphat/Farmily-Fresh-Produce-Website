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
    // COUNT QUERY
    const { count, error: countError } = await supabase
      .from("userfavorite")
      .select("*", { count: "exact", head: true })
      .eq("userid", userid);

    if (countError) throw countError;

    // DATA QUERY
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

    console.log("FINAL COUNT:", count);
    console.log("totalPages:", Math.ceil(count / limit));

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

  //Add favorite
  async addFavorite(userid, productid) {
    // Check if favorite already exists
    const { data: existing, error: existingError } = await supabase
      .from("userfavorite")
      .select("userid, productid")
      .eq("userid", userid)
      .eq("productid", productid)
      .maybeSingle();

    if (existingError && existingError.code !== "PGRST116") {
      // Ignore "No rows" error code, throw others
      throw existingError;
    }

    if (existing) {
      return { data: existing, alreadyExists: true };
    }

    const { data, error } = await supabase
      .from("userfavorite")
      .insert({
        userid,
        productid,
        adddate: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return { data, alreadyExists: false };
  },

  //Remove favorite
  async removeFavorite(userid, productid) {
    const { error } = await supabase
      .from("userfavorite")
      .delete()
      .eq("userid", userid)
      .eq("productid", productid);

    if (error) throw error;
    return { success: true };
  },

  //Get receipt
  async getMyReceipts(userid, limit, offset) {
    // COUNT QUERY
    const { count, error: countError } = await supabase
      .from("receipt")
      .select("*", { count: "exact", head: true })
      .eq("userid", userid);

    if (countError) throw countError;

    // DATA QUERY
    const { data, error } = await supabase
      .from("receipt")
      .select(`
      receiptid,
      shipcost,
      totalmoney,
      createdat,
      paymentmethod,
      receipt_state,
      usercontact:contactid (
        phonenumber,
        address,
        receiver
      ),
      receiptdetail (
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
        ),
        buyamount,
        productcost
      )
    `)
      .eq("userid", userid)
      .order("createdat", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return {
      data: data.map(f => ({
        receiptid: f.receiptid,
        shipcost: f.shipcost,
        totalmoney: f.totalmoney,
        createdat: f.createdat,
        paymentmethod: f.paymentmethod,
        receipt_state: f.receipt_state,
        usercontact: f.usercontact,

        receiptdetail: f.receiptdetail.map(rd => ({
          buyamount: rd.buyamount,
          productcost: rd.productcost,
          product: rd.product
        }))
      })),
      pagination: {
        page: Math.floor(offset / limit) + 1,
        limit: limit,
        totalPages: Math.ceil(count / limit),
        totalItems: count
      }
    };
  },

  //Get subscription
  async getMySubscriptions(userid, limit, offset) {
    // COUNT QUERY
    const { count, error: countError } = await supabase
      .from("subscription")
      .select("*", { count: "exact", head: true })
      .eq("userid", userid);

    if (countError) throw countError;

    // DATA QUERY
    const { data, error } = await supabase
      .from("subscription")
      .select(`
      subscriptionid,
      totalmoney,
      usernote,
      package (
        packageid,
        packagename,
        numberofdays,
        maximumdays,
        price
      ),
      subscriptiondetail (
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
        ),
        buyamount,
        productcost
      )
    `)
      .eq("userid", userid)
      // .order("createdat", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return {
      data: data.map(f => ({
        subscriptionid: f.subscriptionid,
        totalmoney: f.totalmoney,
        usernote: f.usernote,
        createdat: f.createdat,
        paymentmethod: f.paymentmethod,

        package: f.package, // trả nguyên object

        subscriptiondetail: f.subscriptiondetail
      })),
      pagination: {
        page: Math.floor(offset / limit) + 1,
        limit: limit,
        totalPages: Math.ceil(count / limit),
        totalItems: count
      }
    };
  },

  // Get User Contacts
  async getUserContacts(userid) {
    const { data, error } = await supabase
      .from("usercontact")
      .select("*")
      .eq("userid", userid)
      .eq("state", "using")
      .eq("state", "using");

    console.log(`[UserRepository] getUserContacts for ${userid}:`, data?.length || 0, "records found.");

    if (error) throw new Error(error.message);
    return data;
  },

  //Get shipping info
  async getUserShippingInfo(userid) {
    const { data, error } = await supabase
      .from("usercontact")
      .select("*")
      .eq("userid", userid)
      .eq("state", "using");

    if (error) throw error;

    return data;
  },

  // Add shipping info
  async addShippingInfo(userid, payload) {
    if (payload.is_default === true) {
      await supabase
        .from("usercontact")
        .update({ is_default: false })
        .eq("userid", userid);
    }

    // 3. Insert new address
    const { data, error } = await supabase
      .from("usercontact")
      .insert({
        ...payload,
        userid,
        state: "using"
      })
      .select()
      .single();

    if (error) throw error;

    return data;
  },

  //Delete shipping info
  async deleteShippingInfo(userid, contactid) {
    const { data: checkIsDefault, error: checkIsDefaultError } = await supabase
      .from("usercontact")
      .select("contactid")
      .eq("userid", userid)
      .eq("contactid", contactid)
      .eq("is_default", true)
      .maybeSingle();

    if (checkIsDefaultError) throw checkIsDefaultError;
    console.log(checkIsDefault);

    if (!!checkIsDefault === true) {
      throw new Error("Địa chỉ mặc định không thể xóa");
    }

    const { error } = await supabase
      .from("usercontact")
      .update({ state: "deleted" })
      .eq("userid", userid)
      .eq("contactid", contactid);

    if (error) throw error;

    return true;
  },

  //Update shipping info
  async updateShippingInfo(userid, contactid, payload) {
    const { data: checkIsDefault, error: checkIsDefaultError } = await supabase
      .from("usercontact")
      .select("contactid")
      .eq("userid", userid)
      .eq("contactid", contactid)
      .eq("is_default", true)
      .maybeSingle();

    if (checkIsDefaultError) throw checkIsDefaultError;

    if (!!checkIsDefault === false && payload.is_default === true) {
      await supabase
        .from("usercontact")
        .update({ is_default: false })
        .eq("userid", userid);
    }

    if (!!checkIsDefault === true && payload.is_default === false) {
      throw new Error("Địa chỉ mặc định là bắt buộc")
    }

    const { data, error } = await supabase
      .from("usercontact")
      .update(payload)
      .eq("userid", userid)
      .eq("contactid", contactid)
      .select()
      .single();

    if (error) throw error;

    return true;
  },


};
