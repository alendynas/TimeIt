import { api } from "./api";
import { getToken } from "./authService";

function getAuthHeaders() {
    const token = getToken();

    return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function sendAssistantMessage(message, conversationId) {
    if (!message?.trim()) {
        throw new Error("Message content is required to send a message.");
    }

    return api.post("/assistant/chat",
        {
            message: message.trim(),
            conversationId,
        },
        {
            headers: getAuthHeaders(),
        }
    );
}

/* This is to retrieve previous conversation message in conversation history. It will return the previous messages in the conversation. */
export async function getAssistantConversations() {
    return api.get("/assistant/conversations", {
        headers: getAuthHeaders(),
    });
}

/* This is to retrive previous conversation message in conversation history. It will return the previous messages in the conversation. */
export async function getConversationById(conversationId) {
    if (!conversationId) {
        throw new Error("Conversation ID is required to fetch a conversation.");
    }

    return api.get(`/assistant/conversations/${encodeURIComponent(conversationId)}`, {
        headers: getAuthHeaders(),
    });
}

/* Delete a conversation by its ID. This will remove the conversation and its messages from the history. */

/* Delete a conversation by its ID. */
export async function deleteConversation(conversationId) {
    if (!conversationId) {
        throw new Error("Conversation ID is required to delete a conversation.");
    }

    return api.delete(
        `/assistant/conversations/${encodeURIComponent(conversationId)}`,
        {
            headers: getAuthHeaders(),
        }
    );
}

/* Clear all conversations from the history. */
export async function clearAssistantConversations() {
    return api.delete("/assistant/conversations", {
        headers: getAuthHeaders(),
    });
}
