import { Link, useNavigate } from "react-router-dom";
import { api, setToken } from "../api.js";
import AuthForm from "../components/AuthForm.jsx";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    const { access_token } = await api.login(email, password);
    setToken(access_token);
    navigate("/dashboard");
  };

  return (
    <AuthForm
      title="Giriş yap"
      buttonText="Giriş yap"
      onSubmit={handleLogin}
      footer={<>Hesabın yok mu? <Link to="/register" className="text-indigo-600">Kayıt ol</Link></>}
    />
  );
}
