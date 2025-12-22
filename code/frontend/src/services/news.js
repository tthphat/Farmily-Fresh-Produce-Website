const API_URL = '/api/news';

export const getAllNews = async () => {
    const res = await fetch(API_URL);

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Failed to fetch news";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }

    return body; // Expected: { success: true, data: [...] }
};

export const createNews = async (data, token) => {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Failed to create news";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }

    return body;
};

export const updateNews = async (id, data, token) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Failed to update news";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }

    return body;
};

export const deleteNews = async (id, token) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Failed to delete news";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }

    return body;
};

export const uploadNewsImage = async (file, token) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_URL}/upload-image`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    });

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.error || body?.message || "Failed to upload image";
        throw new Error(msg);
    }

    return body.url;
};
