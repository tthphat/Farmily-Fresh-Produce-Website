// const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

// Lấy danh sách sản phẩm với filter cơ bản (nếu cần)
export async function fetchProducts(params = {}) {
  const query = new URLSearchParams();

  if (params.ptypeId) query.set("ptypeId", params.ptypeId);
  if (params.keyword) query.set("keyword", params.keyword);
  if (params.minPrice) query.set("minPrice", params.minPrice);
  if (params.maxPrice) query.set("maxPrice", params.maxPrice);
  if (params.sort) query.set("sort", params.sort);

  if (params.page) query.set("page", params.page);
  if (params.limit) query.set("limit", params.limit);
  // Default excludeCombo to true unless explicitly set to false
  if (params.excludeCombo !== false) query.set("excludeCombo", "true");

  const qs = query.toString();
  const url = `/api/products${qs ? `?${qs}` : ""}`;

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

  const url = `/api/products/${id}`;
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
  const url = `/api/products/combos/list`;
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

  const url = `/api/products/${productId}/ratings`;
  const headers = { "Content-Type": "application/json" };

  // Try to get token from localStorage if available (client-side)
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(url, {
    headers,
    next: { revalidate: 0 }
  });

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

// Đánh giá sản phẩm
export async function rateProduct(productId, data, token) {
  if (!productId) throw new Error("Thiếu product id");

  const url = `/api/products/${productId}/rating`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể gửi đánh giá";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Cập nhật sản phẩm (Admin)
export async function updateProduct(id, data) {
  const url = `/api/products/${id}`;
  const res = await fetch(url, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể cập nhật sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Lấy danh sách loại sản phẩm
export async function fetchProductTypes() {
  const url = `/api/product-types`;
  const res = await fetch(url);

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = [];
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể tải danh sách loại sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Tạo combo mới (Admin)
export async function createCombo(data, token) {
  const url = `/api/products/combos`;
  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể tạo combo";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Thêm sản phẩm (Admin)
export async function addProduct(data) {
  const url = `/api/products`;
  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể thêm sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Upload ảnh sản phẩm (qua Backend để bypass RLS)
export async function uploadProductImage(file) {
  const url = `/api/products/upload-image`;
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.error || body?.message || "Upload ảnh thất bại";
    throw new Error(msg);
  }

  return body.url;
}

// Upload ảnh đánh giá (bypass RLS via Backend)
export async function uploadReviewImage(file, token) {
  const url = `/api/products/rating/upload-image`;
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`
    },
    body: formData,
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.error || body?.message || "Upload ảnh thất bại";
    throw new Error(msg);
  }

  return body.url;
}

// Xóa sản phẩm (Admin)
export async function deleteProduct(id) {
  const url = `/api/products/${id}`;
  const res = await fetch(url, {
    method: "DELETE",
    credentials: "include",
  });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Không thể xóa sản phẩm";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// Toggle trạng thái review (Admin)
export async function toggleReviewState(ratingId, token) {
  const url = `/api/products/ratings/${ratingId}/state`;
  const res = await fetch(url, {
    method: "PUT",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  let body = {};
  try { body = await res.json(); } catch { }

  if (!res.ok) {
    throw new Error(body?.error || body?.message || "Không thể thay đổi trạng thái");
  }

  return body;
}

// Lấy sản phẩm có đánh giá cao nhất (Home Page)
export async function fetchHighestRatedProducts(limit = 8) {
  const url = `/api/products/home/highest-rating?limit=${limit}`;
  const res = await fetch(url, { next: { revalidate: 0 } });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    console.error("fetchHighestRatedProducts error", body);
    return []; // Return empty array or handle error as needed, existing component expects data field in success response but we can normalize here?
    // Existing component expects: json.success && setProduct(json.data)
    // Let's return the body as is or normalized?
    // The component does: if (json.success) setProduct(json.data)
  }
  return body;
}

// Lấy sản phẩm mới nhất (Home Page)
export async function fetchNewestProducts(limit = 8) {
  const url = `/api/products/home/newest?limit=${limit}`;
  const res = await fetch(url, { next: { revalidate: 0 } });

  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    console.error("fetchNewestProducts error", body);
    return [];
  }
  return body;
}
