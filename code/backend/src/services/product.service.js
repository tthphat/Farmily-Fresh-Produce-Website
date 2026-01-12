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

  async search({ ptypeId, keyword, minPrice, maxPrice, sort, page = 1, limit = 10, excludeCombo = false }) {
    let query = supabase
      .from("product")
      .select("*, producttype(ptypename)", { count: "exact" })
      .eq("state", 1);

    // Exclude Combo
    if (excludeCombo) {
      const { data: typeData } = await supabase
        .from("producttype")
        .select("ptypeid")
        .ilike("ptypename", "Combo")
        .single();

      if (typeData) {
        query = query.neq("ptypeid", typeData.ptypeid);
      }
    }

    // Filter theo loại
    if (ptypeId) {
      query = query.eq("ptypeid", ptypeId);
    }

    // Search theo tên
    if (keyword) {
      query = query.ilike("productname", `%${keyword}%`);
    }

    // Giá tối thiểu
    if (minPrice) {
      query = query.gte("priceperunit", minPrice);
    }

    // Giá tối đa
    if (maxPrice) {
      query = query.lte("priceperunit", maxPrice);
    }

    // Sort
    if (sort === "price_asc") {
      query = query.order("priceperunit", { ascending: true });
    } else if (sort === "price_desc") {
      query = query.order("priceperunit", { ascending: false });
    } else {
      query = query.order("productid", { ascending: false });
    }

    //  Pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;
    return { products: data, total: count, page, limit };
  },

  // =========================
  // Lấy sản phẩm theo ID
  // =========================
  async getById(id) {
    const { data: product, error } = await supabase
      .from("product")
      .select("*, producttype(ptypename)")
      .eq("productid", id)
      .single();

    if (error) throw error;

    // Check if it's a combo
    const isCombo = product.producttype?.ptypename?.toLowerCase() === 'combo';

    if (isCombo) {
      // Fetch items
      const { data: comboItems, error: itemsError } = await supabase
        .from("productcombo")
        .select(`
            amount,
            product:productid (
                productid,
                productname,
                productimage,
                unit,
                unitamount,
                priceperunit
            )
        `)
        .eq("comboid", id);

      if (itemsError) throw itemsError;

      return {
        ...product,
        items: comboItems.map(i => ({
          amount: i.amount,
          product: i.product
        }))
      };
    }

    return product;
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
    // 1. Get Combo Type ID
    const { data: typeData, error: typeError } = await supabase
      .from("producttype")
      .select("ptypeid")
      .ilike("ptypename", "Combo")
      .single();

    if (typeError || !typeData) {
      console.error("Combo type not found or error:", typeError);
      return [];
    }

    const comboTypeId = typeData.ptypeid;

    // 2. Get Combo Products
    const { data: products, error } = await supabase
      .from("product")
      .select("*")
      .eq("ptypeid", comboTypeId)
      .eq("state", 1);

    if (error) throw error;
    if (!products || products.length === 0) return [];

    // 3. Get Items for these combos
    const comboIds = products.map(p => p.productid);
    const { data: comboItems, error: itemsError } = await supabase
      .from("productcombo")
      .select(`
        comboid,
        amount,
        product:productid (
            productid,
            productname,
            productimage,
            unit,
            unitamount,
            priceperunit
        )
      `)
      .in("comboid", comboIds);

    if (itemsError) throw itemsError;

    // 4. Merge items into products
    const result = products.map(p => {
      const items = comboItems.filter(item => item.comboid === p.productid);
      return {
        ...p,
        items: items.map(i => ({
          amount: i.amount,
          product: i.product
        }))
      };
    });

    return result;
  },

  // =========================
  // Tạo Combo mới
  // =========================
  async createCombo(payload) {
    // Payload should include:
    // - productname, productimage, productdescription, priceperunit (total price), etc.
    // - items: array of { productid, amount }

    // 1. Get Combo Type ID
    const { data: typeData, error: typeError } = await supabase
      .from("producttype")
      .select("ptypeid")
      .ilike("ptypename", "Combo")
      .single();

    if (typeError || !typeData) throw new Error("Product Type 'Combo' not found.");

    const comboTypeId = typeData.ptypeid;

    // 2. Create the Combo Product Wrapper
    const { data: comboProduct, error: createError } = await supabase
      .from("product")
      .insert({
        productname: payload.productname,
        productimage: payload.productimage,
        productdescription: payload.productdescription,
        unit: "combo",
        unitamount: 1,
        priceperunit: payload.priceperunit, // Total price of the combo
        storage: payload.storage || 0,
        // startselling: payload.startselling || new Date(), // Column does not exist
        // endselling: payload.endselling, // Column does not exist
        ptypeid: comboTypeId,
        state: 1
      })
      .select()
      .single();

    if (createError) throw createError;
    const comboId = comboProduct.productid;

    // 3. Insert items into productcombo
    if (payload.items && payload.items.length > 0) {
      const comboItems = payload.items.map(item => ({
        comboid: comboId,
        productid: item.productid,
        amount: item.amount
      }));

      const { error: itemsError } = await supabase
        .from("productcombo")
        .insert(comboItems);

      if (itemsError) {
        throw itemsError;
      }
    }

    return comboProduct;
  },

  // =========================
  // Lấy danh sách đánh giá cho 1 sản phẩm
  // =========================
  async getRatingsForProduct(productId, isAdmin = false) {
    // Lấy tất cả bản ghi đánh giá theo productid, kèm thông tin user cơ bản
    let query = supabase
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

    if (!isAdmin) {
      // If not admin, only show visible reviews (state = true)
      query = query.eq("state", true);
    }

    // Execute query
    const { data, error } = await query;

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
    // Exclude Combo
    const { data: typeData } = await supabase
      .from("producttype")
      .select("ptypeid")
      .ilike("ptypename", "Combo")
      .single();

    let query = supabase
      .from("product")
      .select("*")
      .eq("state", 1);

    if (typeData) {
      query = query.neq("ptypeid", typeData.ptypeid);
    }

    const { data, error } = await query
      .limit(limit)
      .order("rate", { ascending: false });

    if (error) throw error;
    return data;
  },

  async getLimitedNewsProducts(limit) {
    // Exclude Combo
    const { data: typeData } = await supabase
      .from("producttype")
      .select("ptypeid")
      .ilike("ptypename", "Combo")
      .single();

    let query = supabase
      .from("product")
      .select("*")
      .eq("state", 1);

    if (typeData) {
      query = query.neq("ptypeid", typeData.ptypeid);
    }

    const { data, error } = await query
      .limit(limit)
      .order("productid", { ascending: false });

    if (error) throw error;
    return data;
  },
};
