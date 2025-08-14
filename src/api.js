const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080";

function getAuthHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) Object.assign(headers, getAuthHeader());

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json().catch(() => ({})) : await res.text();

  if (!res.ok) {
    const message = typeof data === "string" ? data : (data?.message || data?.error || "Request failed");
    throw new Error(message);
  }
  return data;
}

export const api = {
  register: (payload) => request("/auth/register", { method: "POST", body: payload }),
login:    (payload) => request("/auth/login",    { method: "POST", body: payload }),

getTasks:     () => request("/api/tasks",                { auth: true }),
createTask:   (p) => request("/api/tasks",               { method: "POST", body: p, auth: true }),
updateTask:   (id,p) => request(`/api/tasks/${id}`,      { method: "PUT", body: p, auth: true }),
deleteTask:   (id) => request(`/api/tasks/${id}`,        { method: "DELETE", auth: true }),

};
