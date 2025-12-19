export async function loginApi(email, password) {
  // Đăng nhập
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  // Nếu API trả lỗi
  if (!res.ok) {
    // Ưu tiên message từ API
    const msg = body?.message ||
      body?.error ||
      "Frontend-auth.js: Có lỗi xảy ra khi đăng nhập";

    // Cho lỗi nhiều dữ liệu hơn
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  console.log("Frontend-auth.js: Login successfully", body);
  return body;
}

// Đăng ký
export async function registerApi(input) {
  console.log("Frontend-auth.js: Register", input);
  const sendInput = {
    email: input.email,
    password: input.password,
    fullname: input.fullname,
    phonenumber: input.phonenumber,
    address: input.address,
    gender: input.gender,
    username: input.username,
    date_of_birth: input.date_of_birth,
  };

  console.log("Frontend-auth.js: Register sendInput", sendInput);

  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sendInput),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  // Nếu API trả lỗi
  if (!res.ok) {
    // Ưu tiên message từ API
    const msg = body?.message ||
      body?.error ||
      "Frontend-auth.js: Có lỗi xảy ra khi đăng ký";
    console.log("Frontend-auth.js: Register error - ", msg);

    // Cho lỗi nhiều dữ liệu hơn
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  console.log("Frontend-auth.js: Register successfully", body);
  return body;
}

// Lấy dữ liệu người dùng từ local strorage thông qua token
export async function fetchProfileFromToken(token) {
  const res = await fetch("api/users/me", {
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Frontend-auth.js: Có lỗi xảy ra khi lấy thông tin người dùng";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    console.log("Frontend-auth.js: Load local storage error", error);
    throw error;
  }
  console.log("Frontend: Load local storage successfully", body);
  return body;
}

// Đổi mật khẩu
export async function changePasswordApi(data, token) {
  const res = await fetch("/api/users/change-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token,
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
    const msg = body?.message || body?.error || "Frontend-auth.js: Có lỗi xảy ra khi đổi mật khẩu";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    console.log("Frontend-auth.js: Change password error", error);
    throw error;
  }
  return body;
}



// Lấy thông tin người dùng (đầy đủ)
export async function getUserInfo(token) {
  console.log("Frontend-auth.js-getUserInfo: ", token);
  const res = await fetch("api/users/user", {
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy thông tin người dùng";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    console.log("Frontend: Get user info error", error);
    throw error;
  }
  console.log("Frontend: Get user info successfully", body);
  return body;
}

