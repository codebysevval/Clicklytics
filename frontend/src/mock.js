// Backend hazır olana kadar kullanılan sahte API. Cevaplar docs/api.md ile aynı biçimde.
const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));
const BASE = "http://localhost:8000";

let links = [
  {
    id: 2,
    short_code: "Gh72Lpq",
    short_url: `${BASE}/Gh72Lpq`,
    original_url: "https://github.com/codebysevval/Clicklytics",
    click_count: 17,
    created_at: "2026-12-03T10:15:00",
  },
  {
    id: 1,
    short_code: "a7Kx2Qp",
    short_url: `${BASE}/a7Kx2Qp`,
    original_url: "https://www.example.com/cok/uzun/bir/adres?kaynak=instagram",
    click_count: 42,
    created_at: "2026-12-01T09:00:00",
  },
];
let nextId = 3;

const randomCode = () =>
  Array.from({ length: 7 }, () =>
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 62)]
  ).join("");

export const mockApi = {
  async register(email) {
    await wait();
    return { id: 1, email };
  },
  async login(email, password) {
    await wait();
    if (password.length < 8) throw new Error("E-posta veya şifre yanlış.");
    return { access_token: "mock-token", token_type: "bearer" };
  },
  async listLinks() {
    await wait();
    return [...links];
  },
  async createLink(url, custom_code = null) {
    await wait();
    if (!/^https?:\/\/.+\..+/.test(url)) throw new Error("Geçersiz URL.");
    const code = custom_code || randomCode();
    const link = {
      id: nextId++,
      short_code: code,
      short_url: `${BASE}/${code}`,
      original_url: url,
      click_count: 0,
      created_at: new Date().toISOString().slice(0, 19),
    };
    links = [link, ...links];
    return link;
  },
  async deleteLink(id) {
    await wait();
    links = links.filter((l) => l.id !== id);
    return null;
  },
  async getStats(id, days = 7) {
    await wait();
    const daily = Array.from({ length: days }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (days - 1 - i));
      return { date: d.toISOString().slice(0, 10), clicks: Math.floor(Math.random() * 12) };
    });
    return {
      link_id: id,
      total_clicks: daily.reduce((s, d) => s + d.clicks, 0),
      daily,
      devices: { mobile: 25, desktop: 15, tablet: 2 },
      browsers: { Chrome: 30, Safari: 8, Firefox: 4 },
      referrers: { "instagram.com": 20, direct: 22 },
    };
  },
  async getTop() {
    await wait();
    return [...links]
      .sort((a, b) => b.click_count - a.click_count)
      .slice(0, 5)
      .map(({ id, short_code, original_url, click_count }) => ({ id, short_code, original_url, click_count }));
  },
};
