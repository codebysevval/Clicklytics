import { Link, useNavigate } from "react-router-dom";
import { api, setToken } from "../api.js";
import AuthForm from "../components/AuthForm.jsx";

export default function Register() {
  const navigate = useNavigate();

  // Kayıttan sonra otomatik giriş yapıp panele yönlendirir
  const handleRegister = async (email, password) => {
    await api.register(email, password);
    const { access_token } = await api.login(email, password);
    setToken(access_token);
    navigate("/dashboard");
  };

  return (
    <AuthForm
      title="Kayıt ol"
      buttonText="Hesap oluştur"
      onSubmit={handleRegister}
      footer={<>Zaten hesabın var mı? <Link to="/login" className="text-indigo-600">Giriş yap</Link></>}
    />
  );
}
