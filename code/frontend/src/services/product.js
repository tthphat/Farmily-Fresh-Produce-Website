const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

// Lấy danh sách sản phẩm với filter cơ bản (nếu cần)
export async function fetchProducts(params = {}) {
  const query = new URLSearchParams();

  if (params.ptypeId) query.set("ptypeId", params.ptypeId);
  if (params.keyword) query.set("keyword", params.keyword);
  if (params.minPrice) query.set("minPrice", params.minPrice);
  if (params.maxPrice) query.set("maxPrice", params.maxPrice);
  if (params.sort) query.set("sort", params.sort);

  const qs = query.toString();
  const url = `${BASE_URL}/api/products${qs ? `?${qs}` : ""}`;

  const res = await fetch(url, { next: { revalidate: 0 } });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể tải danh sách sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }
  console.log('Service Product-fetchProducts', body);
  return body;
}

// Lấy chi tiết 1 sản phẩm theo id
export async function fetchProductById(id) {
  if (!id) throw new Error("Thiếu product id");

  const url = `${BASE_URL}/api/products/${id}`;
  const res = await fetch(url, { next: { revalidate: 0 } });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể tải chi tiết sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Lấy danh sách combo sản phẩm
export async function fetchCombos() {
  const url = `${BASE_URL}/api/products/combos/list`;
  const res = await fetch(url, { next: { revalidate: 0 } });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể tải danh sách combo";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Lấy danh sách rating + thống kê cho 1 sản phẩm
export async function fetchProductRatings(productId) {
  if (!productId) throw new Error("Thiếu product id");

  const url = `${BASE_URL}/api/products/${productId}/ratings`;
  const res = await fetch(url, { next: { revalidate: 0 } });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg =
      body?.message || body?.error || "Không thể tải đánh giá sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body; // { ratings, averageRating, ratingCount }
}
