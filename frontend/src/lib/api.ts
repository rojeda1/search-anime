import axios from "axios";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export async function apiRequest<T = any>(endpoint: string, method: "GET" | "POST" | "DELETE" = "GET", data?: any, token?: string): Promise<T> {
    const headers: any = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await axios({
        url: `${API_URL}${endpoint}`,
        method,
        data,
        headers
    });
    return res.data;
}

export async function addFavorite(payload: any, token: string) {
    return apiRequest("/favorites", "POST", payload, token);
}
export async function removeFavorite(animeId: number, token: string) {
    return apiRequest(`/favorites/${animeId}`, "DELETE", undefined, token);
}
