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

// Admin: Get all receipts with optional state filter
export async function getAllReceipts(page = 1, limit = 10, state = null) {
    let url = `/api/receipts/admin?page=${page}&limit=${limit}`;
    if (state) {
        url += `&state=${encodeURIComponent(state)}`;
    }

    const res = await fetch(url, {
        credentials: "include",
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = { data: [], pagination: {} };
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy danh sách đơn hàng";
        throw new Error(msg);
    }

    return body;
}

// Admin: Update receipt state
export async function updateReceiptState(receiptId, newState) {
    const res = await fetch(`/api/receipts/admin/${receiptId}/state`, {
        method: "PATCH",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ state: newState })
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi cập nhật trạng thái";
        throw new Error(msg);
    }

    return body;
}

// User: Confirm order received
export async function confirmOrderReceived(receiptId) {
    const res = await fetch(`/api/receipts/${receiptId}/state`, {
        method: "PATCH",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ state: 'đã giao' })
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Không thể cập nhật trạng thái đơn hàng";
        throw new Error(msg);
    }

    return body;
}
