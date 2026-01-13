export async function loginApi(email, password) {
  // Đăng nhập
  const res = await fetch("/api/auth/login", {
    method: "POST",
    credentials: "include",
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
      "Có lỗi xảy ra khi đăng nhập";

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
  console.log("Frontend-auth.js: Register input", input);
  const res = await fetch("/api/auth/register", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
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
      "Có lỗi xảy ra khi đăng ký";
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
export async function fetchProfileFromToken() {
  const res = await fetch("/api/users/me", {
    credentials: "include",
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (res.status === 401) {
    return;
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy thông tin người dùng";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }
  console.log("Frontend-auth.js: Load local storage successfully", body);
  return body;
}


// logout
export async function LogoutApi() {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi đăng xuất";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }
}

// forgot password
export async function forgotPasswordApi(email) {
  console.log("Frontend-auth.js: Forgot password input", email);
  const res = await fetch("/api/auth/forgot-password", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi quên mật khẩu";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}

// verify OTP
export async function verifyOtpApi(data) {
  console.log("Frontend-auth.js: Verify OTP input", data);
  const res = await fetch("/api/auth/verify-otp", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi xác nhận OTP";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body.resetToken;
}

// reset password
export async function resetPasswordApi(payload) {
  console.log("Frontend-auth.js: Reset password input", payload);
  const res = await fetch("/api/auth/reset-password", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi reset mật khẩu";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }
}

// verify email register
export async function verifyEmailApi(payload) {
  console.log("Frontend-auth.js: Verify email input", payload);
  const res = await fetch("/api/auth/verify-email", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi xác nhận email";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }
  console.log("Frontend-auth.js: Verify email successfully", body);
  return body;
}

// resend OTP
export async function resendOtpApi(payload) {
  console.log("Frontend-auth.js: Resend OTP input", payload);
  const res = await fetch("/api/auth/resend-otp", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let body = {};

  try {
    body = await res.json();
  } catch {
    body = {};
  }

  if (!res.ok) {
    const msg = body?.message || body?.error || "Có lỗi xảy ra khi gửi lại OTP";
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }
  console.log("Frontend-auth.js: Resend OTP successfully", body);
  return body;
}