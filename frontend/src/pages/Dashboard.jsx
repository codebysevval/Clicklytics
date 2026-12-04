import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    api
      .listLinks()
      .then(setLinks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleShorten = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const link = await api.createLink(url);
      setLinks((prev) => [link, ...prev]);
      setUrl("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu link silinsin mi?")) return;
    await api.deleteLink(id);
    setLinks((prev) => prev.filter((l) => l.id !== id));
  };

  const handleCopy = async (link) => {
    await navigator.clipboard.writeText(link.short_url);
    setCopiedId(link.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-xl font-semibold">Linkini kısalt</h1>
        <form onSubmit={handleShorten} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="url"
            required
            placeholder="https://cok-uzun-bir-adres.com/..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 rounded-lg border px-3 py-2 focus:outline-indigo-500"
          />
          <button className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700">
            Kısalt
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </section>

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">Linklerim</h2>
        {loading ? (
          <p className="text-slate-500">Yükleniyor...</p>
        ) : links.length === 0 ? (
          <p className="text-slate-500">Henüz link yok. Yukarıdan ilk linkini kısalt.</p>
        ) : (
          <ul className="divide-y">
            {links.map((link) => (
              <li key={link.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <a href={link.short_url} target="_blank" rel="noreferrer" className="font-medium text-indigo-600">
                    {link.short_url.replace(/^https?:\/\//, "")}
                  </a>
                  <p className="truncate text-sm text-slate-500">{link.original_url}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-sm">
                  <span className="rounded bg-slate-100 px-2 py-1">{link.click_count} tıklama</span>
                  <button onClick={() => handleCopy(link)} className="text-slate-600 hover:text-slate-900">
                    {copiedId === link.id ? "Kopyalandı" : "Kopyala"}
                  </button>
                  <button onClick={() => handleDelete(link.id)} className="text-red-600 hover:text-red-700">
                    Sil
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
