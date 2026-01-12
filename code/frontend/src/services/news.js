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

export const createNews = async (data) => {
    const res = await fetch(API_URL, {
        method: 'POST',
        credentials: "include",
        headers: {
            'Content-Type': 'application/json',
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

export const updateNews = async (id, data) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        credentials: "include",
        headers: {
            'Content-Type': 'application/json',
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

export const deleteNews = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        credentials: "include",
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

export const uploadNewsImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_URL}/upload-image`, {
        method: 'POST',
        credentials: "include",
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

export const fetchLatestNews = async () => {
    const res = await fetch(`${API_URL}/latest3`);

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Failed to fetch latest news";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }

    return body; // Expected: { success: true, data: [...] }
};

export const fetchNewsById = async (id) => {
    const res = await fetch(`${API_URL}/${id}`);

    let body = {};
    try {
        body = await res.json();
    } catch {
        body = {};
    }

    if (!res.ok) {
        const msg = body?.message || body?.error || "Failed to fetch news detail";
        const error = new Error(msg);
        error.code = res.status;
        error.details = body;
        throw error;
    }

    return body; // Expected: { success: true, data: { ... } }
};