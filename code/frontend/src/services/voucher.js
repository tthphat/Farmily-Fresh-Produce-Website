
export async function getAvailableVouchers(items) {
    const token = localStorage.getItem("token");
    if (!token) return { shipVouchers: [], productVouchers: [] };

    // items: [{ productId: 1, quantity: 1 }, ...]
    const res = await fetch("/api/vouchers/available", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify({ items }),
    });

    if (!res.ok) {
        console.error("Failed to fetch vouchers");
        return { shipVouchers: [], productVouchers: [] };
    }

    try {
        return await res.json();
    } catch {
        return { shipVouchers: [], productVouchers: [] };
    }
}
