import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { auth } from "../auth";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const token = await api.login(form);
      const tok = typeof token === "string" ? token : token.token;
      if (!tok) throw new Error("No token in response");
      auth.login(tok);
      navigate("/tasks");
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Welcome back</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit" className="btn primary">Login</button>
      </form>
      {msg && <p className="msg error">{msg}</p>}
    </div>
  );
}
