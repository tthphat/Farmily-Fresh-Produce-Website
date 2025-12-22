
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
