import { useState } from "react";
import { api } from "../api";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await api.register(form);
      setMsg(typeof res === "string" ? res : "Registered!");
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Create an account</h2>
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
        <button type="submit" className="btn primary">Register</button>
      </form>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
