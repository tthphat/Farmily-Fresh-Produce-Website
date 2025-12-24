function formatMoney(amount) {
    if (amount === null || amount === undefined) return "0 ₫";

    return Number(amount).toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
        maximumFractionDigits: 0
    });
}

export default formatMoney;
