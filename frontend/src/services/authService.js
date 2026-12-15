import { api } from "./api";

const TOKEN_KEY = "timeit_access_token";

function saveToken(token) {
    if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
    }
}

export function getToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
    sessionStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
    return Boolean(getToken());
}

export async function registerUser(userData) {
    const response = await api.post("/auth/register", userData);

    const token = response?.accessToken || response?.token;

    if (token) {
        saveToken(token);
    }

    return response;
}

export async function loginUser(credentials) {
    const response = await api.post("/auth/login", credentials);

    const token = response?.accessToken || response?.token;

    if (token) {
        saveToken(token);
    }

    return response;
}

export async function logoutUser() {
    const token = getToken();

   try {
        if (token) {
            await api.post("/auth/logout", {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
        }
    } finally {
        clearToken();
    }
}

export async function getCurrentUser() {
    const token = getToken();

    if (!token) {
        return null;
    }

    return api.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
}