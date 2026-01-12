
export async function getAvailableVouchers(items) {
    // items: [{ productId: 1, quantity: 1 }, ...]
    const res = await fetch("/api/vouchers/available", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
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
