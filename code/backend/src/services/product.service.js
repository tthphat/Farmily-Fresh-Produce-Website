import { supabase } from "../config/supabase.js";

export const ProductService = {
  // =========================
  // Lấy tất cả sản phẩm đang bán
  // =========================
  async getAll() {
    // ptypenname is fetched via foreign key relationship if "producttype" is the correct table name
    // Supabase/PostgREST syntax: select("*, producttype(ptypename)")
    const { data, error } = await supabase
      .from("product")
      .select("*, producttype(ptypename)")
      .eq("state", 1);

    if (error) throw error;
    return data;
  },

  async getByPTypeId(ptypeId) {
    const { data, error } = await supabase
      .from("product")
      .select("*, producttype(ptypename)")
      .eq("ptypeid", ptypeId)
      .eq("state", 1);

    if (error) throw error;
    return data;
  },

  async search({ ptypeId, keyword, minPrice, maxPrice, sort }) {
    let query = supabase
      .from("product")
      .select("*, producttype(ptypename)")
      .eq("state", 1);

    // ... rest of the code is same until return data

    // 🟢 Filter theo loại
    if (ptypeId) {
      query = query.eq("ptypeid", ptypeId);
    }

    // 🟢 Search theo tên
    if (keyword) {
      query = query.ilike("productname", `%${keyword}%`);
    }

    // 🟢 Giá tối thiểu
    if (minPrice) {
      query = query.gte("priceperunit", minPrice);
    }

    // 🟢 Giá tối đa
    if (maxPrice) {
      query = query.lte("priceperunit", maxPrice);
    }

    // 🟢 Sort
    if (sort === "price_asc") {
      query = query.order("priceperunit", { ascending: true });
    }

    if (sort === "price_desc") {
      query = query.order("priceperunit", { ascending: false });
    }

    const { data, error } = await query;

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
      // .delete()
      .eq("productid", id);

    if (error) throw error;
    return { success: true };
  },

  // =========================
  // Lấy danh sách combo sản phẩm
  // =========================
  async getCombos() {
    // Mỗi combo: bản ghi từ bảng productcombo kèm thông tin sản phẩm
    const { data, error } = await supabase
      .from("productcombo")
      .select(`
        productid,
        amount,
        product:productid (
          productid,
          productname,
          productimage,
          unit,
          unitamount,
          priceperunit
        )
      `);

    if (error) throw error;
    return data;
  },

  // =========================
  // Lấy danh sách đánh giá cho 1 sản phẩm
  // =========================
  async getRatingsForProduct(productId) {
    // Lấy tất cả bản ghi đánh giá theo productid, kèm thông tin user cơ bản
    const { data, error } = await supabase
      .from("productrating")
      .select(`
        *,
        user:userid (
          userid,
          fullname
        )
      `)
      .eq("productid", productId)
      .order("createdate", { ascending: false });

    if (error) throw error;

    const ratings = data || [];
    const ratingCount = ratings.length;
    const averageRating =
      ratingCount === 0
        ? 0
        : ratings.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
        ratingCount;

    return {
      ratings,
      averageRating,
      ratingCount,
    };
  },

	async getHighestRatedProducts(limit) {
		const {data, error} = await supabase
			.from("product")
			.select("*")
			.eq("state", 1)
			.limit(limit)
			.order("rate", {ascending: false});

		if(error) throw error;
		return data;
	},

	async getLimitedNewsProducts(limit) {
		const {data, error} = await supabase
			.from("product")
			.select("*")
			.eq("state", 1)
			.limit(limit)
			.order("productid", {ascending: false});
			
		if(error) throw error;
		return data;
	},
};
