type LoginResponse = { token?: string; user?: any; message?: string };

export async function loginApi(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body?.message || "Login failed");
  return body;
}

export async function registerApi(payload: { name: string; email: string; password: string }) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body?.message || "Register failed");
  return body;
}

export async function fetchProfile(): Promise<any> {
  const res = await fetch("/api/auth/me");
  if (!res.ok) return null;
  return res.json().catch(() => null);
}
