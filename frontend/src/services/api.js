const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

/* API error class

*/

export class ApiError extends Error {
    constructor(message, status, data = null) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

/* API request handler function */

export async function apiRequest(endpoint, options = {}) {
    if (!API_BASE_URL) {
        throw new Error(
            "Backend API base URL is not defined. Please set the VITE_API_BASE_URL environment variable."
        );
    }

    const url = `${API_BASE_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;

    const isFormData = options.body instanceof FormData;

    const headers = {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...options.headers,
    };

    let body = options.body;

    if (
        body &&
        typeof body === 'object' &&
        !(body instanceof FormData)
    ) {
        body = JSON.stringify(body);
    }

    const response = await fetch(url, { ...options, headers });
    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
        ? await response.json()
        : await response.text();

    if (!response.ok) {
        throw new ApiError(
            data?.message || response.statusText || 'API request failed',
            response.status,
            data
        );
    }

    return data;
}

/* HTTP methods */

export const api = {
    get: (endpoint, options = {}) => apiRequest(endpoint, { ...options, method: 'GET' }),
    post: (endpoint, body, options = {}) => apiRequest(endpoint, { ...options, method: 'POST', body }),
    put: (endpoint, body, options = {}) => apiRequest(endpoint, { ...options, method: 'PUT', body }),
    patch: (endpoint, body, options = {}) => apiRequest(endpoint, { ...options, method: 'PATCH', body }),
    delete: (endpoint, options = {}) => apiRequest(endpoint, { ...options, method: 'DELETE' }),
};