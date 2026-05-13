import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    await API.post("/auth/register", form);
    navigate("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-2 text-center">FeladatTár</h1>
      <h2 className="text-lg mb-4 text-center">Regisztráció</h2>

      <input name="username" className="w-full border p-2 mb-2" placeholder="Felhasználónév" onChange={handleChange} />
      <input name="email" className="w-full border p-2 mb-2" placeholder="Email" onChange={handleChange} />
      <input name="password" type="password" className="w-full border p-2 mb-2" placeholder="Jelszó" onChange={handleChange} />

      <button className="w-full bg-black text-white p-2" onClick={handleRegister}>
        Regisztráció
      </button>

      <p className="mt-3 text-center text-sm">
        Már van fiókod? <Link to="/login">Belépés</Link>
      </p>
    </div>
  );
}