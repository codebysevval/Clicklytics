import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearToken, getToken } from "../api.js";

export default function Navbar() {
  const navigate = useNavigate();
  useLocation(); // sayfa değişince giriş durumunu yeniden okumak için
  const loggedIn = Boolean(getToken());

  const logout = () => {
    clearToken();
    navigate("/login");
  };

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="text-xl font-bold text-indigo-600">
          Clicklytics
        </Link>
        {loggedIn ? (
          <button onClick={logout} className="text-sm text-slate-600 hover:text-slate-900">
            Çıkış yap
          </button>
        ) : (
          <nav className="flex gap-4 text-sm">
            <Link to="/login" className="text-slate-600 hover:text-slate-900">Giriş</Link>
            <Link to="/register" className="text-slate-600 hover:text-slate-900">Kayıt ol</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
