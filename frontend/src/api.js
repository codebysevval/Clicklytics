// Tüm backend istekleri buradan geçer. Alan adları docs/api.md ile aynıdır.
import { mockApi } from "./mock.js";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getToken = () => localStorage.getItem("token");
export const setToken = (t) => localStorage.setItem("token", t);
export const clearToken = () => localStorage.removeItem("token");

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && auth) {
    clearToken();
    window.location.href = "/login";
    return;
  }
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = Array.isArray(data?.detail) ? "Geçersiz bilgi girdiniz." : data?.detail;
    throw new Error(detail || `Hata: ${res.status}`);
  }
  return data;
}

const realApi = {
  register: (email, password) =>
    request("/api/auth/register", { method: "POST", body: { email, password }, auth: false }),
  login: (email, password) =>
    request("/api/auth/login", { method: "POST", body: { email, password }, auth: false }),
  listLinks: () => request("/api/links"),
  createLink: (url, custom_code = null) =>
    request("/api/links", { method: "POST", body: { url, custom_code } }),
  deleteLink: (id) => request(`/api/links/${id}`, { method: "DELETE" }),
  getStats: (id, days = 7) => request(`/api/links/${id}/stats?days=${days}`),
  getTop: () => request("/api/stats/top"),
};

export const api = USE_MOCK ? mockApi : realApi;
