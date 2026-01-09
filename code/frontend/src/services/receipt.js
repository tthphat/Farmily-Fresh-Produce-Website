// const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export async function createOrder(payload) {
    const res = await fetch(`/api/receipts`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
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
