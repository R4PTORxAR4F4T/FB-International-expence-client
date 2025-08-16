import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Navabr from "./Navabr";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", { identifier, password });
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div>
      <Navabr></Navabr>
      <div className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded">
        <h2 className="text-xl font-bold mb-4">Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input className="w-full border p-2" placeholder="Email or Username" value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
            <input type="password" className="w-full border p-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="bg-blue-500 text-white px-4 py-2 rounded">Login</button>
          </form>
      </div>
    </div>
  );
}
