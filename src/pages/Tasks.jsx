import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { auth } from "../auth";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editing, setEditing] = useState(null); 
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.isLoggedIn()) {
      navigate("/login");
      return;
    }
   load();
    // eslint-disable-next-line
  }, []);

  async function load() {
    setMsg("");
    try {
      const data = await api.getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await api.createTask(form);
      setForm({ title: "", description: "" });
      await load();
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();
    try {
      await api.updateTask(editing, form);
      setEditing(null);
      setForm({ title: "", description: "" });
      await load();
    } catch (err) {
      setMsg(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.deleteTask(id);
      await load();
    } catch (err) {
      setMsg(err.message);
    }
  }

  function startEdit(t) {
    setEditing(t.id);
    setForm({ title: t.title || "", description: t.description || "" });
  }

  function cancelEdit() {
    setEditing(null);
    setForm({ title: "", description: "" });
  }

  return (
    <div className="card">
      <h2>My Tasks</h2>

      <form onSubmit={editing ? handleUpdate : handleCreate} className="form row">
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="row">
          <button type="submit" className="btn primary">{editing ? "Update" : "Add"}</button>
          {editing && <button type="button" className="btn" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      {msg && <p className="msg error">{msg}</p>}

      <ul className="list">
        {tasks.map((t) => (
          <li key={t.id} className="list-item">
            <div className="item-main">
              <div className="item-title">{t.title}</div>
              {t.description && <div className="item-desc">{t.description}</div>}
            </div>
            <div className="item-actions">
              <button className="btn" onClick={() => startEdit(t)}>Edit</button>
              <button className="btn danger" onClick={() => handleDelete(t.id)}>Delete</button>
            </div>
          </li>
        ))}
        {tasks.length === 0 && <li className="muted">No tasks yet. Add one above!</li>}
      </ul>
    </div>
  );
}
