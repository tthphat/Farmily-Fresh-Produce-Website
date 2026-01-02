const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export async function createOrder(payload) {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Vui lòng đăng nhập để đặt hàng");

    const res = await fetch(`${BASE_URL}/api/receipts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Đặt hàng thất bại";
        throw new Error(msg);
    }

    return body;
}
