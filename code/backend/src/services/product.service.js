import { supabase } from "../config/supabase.js";

export const ProductService = {
  // =========================
  // Lấy tất cả sản phẩm đang bán
  // =========================
  async getAll() {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq("state", 1);

    if (error) throw error;
    return data;
  },

  // =========================
  // Lấy sản phẩm theo ID
  // =========================
  async getById(id) {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq("productid", id)
      .single();

    if (error) throw error;
    return data;
  },

  // =========================
  // Tạo sản phẩm mới
  // =========================
  async create(payload) {
    const { data, error } = await supabase
      .from("product")
      .insert({
        productname: payload.productname,
        productimage: payload.productimage,
        productdescription: payload.productdescription,
        unit: payload.unit,
        unitamount: payload.unitamount,
        priceperunit: payload.priceperunit,
        storage: payload.storage,
        startselling: payload.startselling,
        endselling: payload.endselling,
        ptypeid: payload.ptypeid,
        state: payload.state ?? 1,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // =========================
  // Cập nhật sản phẩm
  // =========================
  async update(id, payload) {
    const { data, error } = await supabase
      .from("product")
      .update(payload)
      .eq("productid", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // =========================
  // Xóa mềm (ngưng bán)
  // =========================
  async delete(id) {
    const { error } = await supabase
      .from("product")
      .update({ state: 0 })
      .eq("productid", id);

    if (error) throw error;
    return { success: true };
  },
};
