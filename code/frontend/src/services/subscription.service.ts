export const getProducts = async () => {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await res.json();
    return { data }; // Wrap in data to match current SubscriptionPage.tsx usage
}

export const createSubscription = async (data: any) => {
    const res = await fetch('/api/subscription', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            packageid: data.packageId,
            usernote: data.note,
            totalmoney: data.total,
            subscriptiondetail: data.products.map((p: any) => ({
                productid: p.id,
                qty: p.buyamount,
                price: p.productcost,
            })),
            paymentMethod: data.paymentMethod
        }),
    });

    if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || "Đăng ký thất bại");
    }

    return await res.json();
};

export const cancelSubscription = async (subscriptionId?: number | string) => {
    const url = subscriptionId
        ? `/api/subscription/${subscriptionId}`
        : `/api/subscription`;
    const res = await fetch(url, {
        method: 'DELETE'
    });
    if (!res.ok) throw new Error("Hủy đăng ký thất bại");
    return await res.json();
}
