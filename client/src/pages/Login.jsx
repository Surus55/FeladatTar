import { useState } from "react";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [deleteEmail, setDeleteEmail] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [showDeleteBox, setShowDeleteBox] = useState(false);

  const [loginError, setLoginError] = useState(""); // login hibaüzenet

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const handleLogin = async () => {
    if (!email && !password) {
      setLoginError("Add meg az email címet és a jelszót!");
      return;
    }
    if (!email) {
      setLoginError("Az email mező kitöltése kötelező!");
      return;
    }
    if (!password) {
      setLoginError("A jelszó mező kitöltése kötelező!");
      return;
    }

    setLoginError(""); // előző hiba törlése

    try {
      const res = await API.post("/auth/login", { email, password });
      dispatch(loginSuccess(res.data));
      navigate("/dashboard");
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Nincs ilyen regisztrált felhasználó!";
      setLoginError(msg);
    }
  };


  const handleDeleteRegistration = async () => {
    if (!deleteEmail && !deletePassword) {
      alert("Add meg az email címet és a jelszót!");
      return;
    }
    if (!deleteEmail) {
      alert("Az email mező kitöltése kötelező!");
      return;
    }
    if (!deletePassword) {
      alert("A jelszó mező kitöltése kötelező!");
      return;
    }

    try {
      const res = await API.post("/auth/delete-user", {
        email: deleteEmail,
        password: deletePassword,
      });

      if (res.data?.success) {
        setShowDeleteBox(false);
        navigate("/");
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Nincs ilyen regisztrált felhasználó!";
      alert(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-2 text-center">FeladatTár</h1>
      <h2 className="text-lg mb-4 text-center">Bejelentkezés</h2>

      <input
        className="w-full border p-2 mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-2"
        type="password"
        placeholder="Jelszó"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* Statikusan helyet foglaló hibaüzenet */}
      <div className="h-6 text-red-600 text-center mb-2">
        {loginError || "\u00A0"}
      </div>

      <button
        className="w-full bg-black text-white p-2"
        onClick={handleLogin}
      >
        Belépés
      </button>

      <p className="mt-3 text-sm text-center">
        Nincs fiókod? <Link to="/register">Regisztráció</Link>
      </p>

      <p className="mt-2 text-sm text-center">
        <button
          onClick={() => setShowDeleteBox(!showDeleteBox)}
          className="text-red-600"
        >
          Regisztráció törlése
        </button>
      </p>

      {showDeleteBox && (
        <div className="mt-5 border rounded p-4 bg-gray-50">
          <h3 className="text-center font-bold mb-3">
            Regisztráció törlése
          </h3>

          <input
            className="w-full border p-2 mb-2"
            placeholder="Email"
            value={deleteEmail}
            onChange={(e) => setDeleteEmail(e.target.value)}
          />

          <input
            className="w-full border p-2 mb-3"
            type="password"
            placeholder="Jelszó"
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
          />

          <button
            className="w-full bg-red-600 text-black p-2 rounded"
            onClick={handleDeleteRegistration}
          >
            Törlés
          </button>
        </div>
      )}
    </div>
  );
}