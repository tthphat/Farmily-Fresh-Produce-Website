// Đổi mật khẩu
export async function changePasswordApi(data, token) {
    const res = await fetch("/api/users/change-password", {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(data),
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi đổi mật khẩu";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        console.log("Frontend-auth.js: Change password error", error);
        throw error;
    }
    console.log("Frontend-auth.js: Change password successfully", body);
    return body;
}



// Lấy thông tin người dùng (đầy đủ)
export async function getUserInfo(token) {
    const res = await fetch("/api/users/user", {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    let body = {};

    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy thông tin người dùng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        console.log("Frontend-auth.js: Get user info error", error);
        throw error;
    }
    console.log("Frontend-auth.js: Get user info successfully", body);
    return body;
}


// Cập nhật thông tin người dùng
export async function updateProfile(data) {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/users/user", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(data),
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi cập nhật thông tin người dùng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        console.log("Frontend-auth.js: Update profile error", error);
        throw error;
    }
    console.log("Frontend-auth.js: Update profile successfully", body);
    return body;
}


// Lấy danh sách sản phẩm yêu thích
export async function fetchFavorite(page, limit) {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/users/favorite?page=${page}&limit=${limit}`, {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    let body = {};

    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy danh sách sản phẩm yêu thích";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        console.log("Frontend-auth.js: Fetch favorite error", error);
        throw error;
    }
    console.log("Frontend-auth.js: Fetch favorite successfully", body);
    return body;
}


// Lấy danh sách đơn hàng
export async function fetchReceipts(page, limit) {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/receipts?page=${page}&limit=${limit}`, {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    let body = {};

    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy danh sách đơn hàng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        console.log("Frontend-auth.js: Fetch receipts error", error);
        throw error;
    }
    console.log("Frontend-auth.js: Fetch receipts successfully", body);
    return body;
}

// fetch SubscriptionReceipts
export async function fetchSubscriptionReceipts(page, limit) {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/subscriptions?page=${page}&limit=${limit}`, {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    let body = {};

    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy danh sách đơn hàng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        console.log("Frontend-auth.js: Fetch receipts error", error);
        throw error;
    }
    console.log("Frontend-auth.js: Fetch receipts successfully", body);
    return body;
}

export async function getAllUsers(token) {
    const res = await fetch("/api/users", {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = [];
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy danh sách người dùng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
    return body;
}

export async function updateUserStatus(userId, status, token) {
    const res = await fetch(`/api/users/update-status/${userId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify({ status }),
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi cập nhật trạng thái";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
    return body;
}

// Thêm sản phẩm vào danh sách yêu thích
export async function addFavorite(productId) {
    const token = localStorage.getItem("token");
    if (!token) {
        const error = new Error("Bạn cần đăng nhập để thêm sản phẩm yêu thích");
        error.code = 401;
        throw error;
    }

    const res = await fetch("/api/users/favorite", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify({ productId }),
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        // Trường hợp sản phẩm đã có trong danh sách yêu thích
        if (res.status === 409) {
            return {
                alreadyExists: true,
                message: body?.message || body?.error || "Sản phẩm đã ở trong danh sách yêu thích",
            };
        }

        const msg = body?.message || body?.error || "Có lỗi xảy ra khi thêm sản phẩm yêu thích";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
    return {
        alreadyExists: false,
        ...body,
    };
}

// Xóa sản phẩm khỏi danh sách yêu thích
export async function removeFavorite(productId) {
    const token = localStorage.getItem("token");
    if (!token) {
        const error = new Error("Bạn cần đăng nhập để xóa sản phẩm yêu thích");
        error.code = 401;
        throw error;
    }

    const res = await fetch(`/api/users/favorite/${productId}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi xóa sản phẩm yêu thích";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
    return body;
}

// Lấy danh sách địa chỉ nhận hàng của user
export async function getUserContacts() {
    const token = localStorage.getItem("token");
    if (!token) return [];

    const res = await fetch("/api/users/contacts", {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });

    if (!res.ok) {
        const errorText = await res.text();
        console.error(`Failed to fetch user contacts: ${res.status} ${res.statusText}`, errorText);
        return [];
    }

    try {
        return await res.json();
    } catch {
        return [];
    }
}

export async function getUserShippingInfo(token) {
    const res = await fetch("/api/users/shipping-info", {
        headers: {
            "Authorization": "Bearer " + token,
        },
    });
    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }
    
    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi lấy thông tin giao hàng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
    return body;
}

// add shipping info
export async function addShippingInfoApi(data, token) {
    const res = await fetch("/api/users/shipping-info", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(data),
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi thêm thông tin giao hàng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
    return body;
}

// delete shipping info
export async function deleteShippingInfoApi(token, shippingID) {
    const res = await fetch(`/api/users/shipping-info/${shippingID}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token,
        }
    });

    if (!res.ok) {
        const body = await res.json();
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi xóa thông tin giao hàng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
}

// update shipping info
export async function updateShippingInfo(token, shippingID, data) {
    const res = await fetch(`/api/users/shipping-info/${shippingID}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const body = await res.json();
        const msg = body?.message || body?.error || "Có lỗi xảy ra khi cập nhật thông tin giao hàng";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }
}