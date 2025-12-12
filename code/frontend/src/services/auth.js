export async function loginApi(email, password) {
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
                "Có lỗi xảy ra khi đăng nhập";

    // Cho lỗi nhiều dữ liệu hơn
    const error = new Error(msg);
    error.code = res.status;
    error.details = body;
    throw error;
  }

  return body;
}


// export async function registerApi(payload: { name: string; email: string; password: string }) {
//   const res = await fetch("/api/auth/register", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });
//   const body = await res.json().catch(() => ({}));
//   if (!res.ok) throw new Error(body?.message || "Register failed");
//   return body;
// }

// export async function fetchProfile(): Promise<any> {
//   const res = await fetch("/api/auth/me");
//   if (!res.ok) return null;
//   return res.json().catch(() => null);
// }
