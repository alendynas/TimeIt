import { api } from "./api";
import { getToken } from "./authService";

function getAuthHeaders() {
    const token = getToken();

    return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getTasks() {
    return api.get("/tasks", {
        headers: getAuthHeaders(),
    });
}

export async function getTaskById(taskId) {
    if (!taskId) {
        throw new Error("Task ID is required to fetch a task.");
    }

    return api.get(`/tasks/${encodeURIComponent(taskId)}`, {
        headers: getAuthHeaders(),
    });
}

export async function createTask(taskData) {
    if (!taskData?.title?.trim()) {
        throw new Error("Task title is required to create a task.");
    }

    return api.post("/tasks", taskData, {
        headers: getAuthHeaders(),
    });
}

export async function updateTask(taskId, taskData) {
    if (!taskId) {
        throw new Error("Task ID is required to update a task.");
    }

    return api.patch(`/tasks/${encodeURIComponent(taskId)}`, taskData, {
        headers: getAuthHeaders(),
    });
}

export async function deleteTask(taskId) {
    if (!taskId) {
        throw new Error("Task ID is required to delete a task.");
    }

    return api.delete(`/tasks/${encodeURIComponent(taskId)}`, {
        headers: getAuthHeaders(),
    });
}

