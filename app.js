// Shared client helpers
export function apiBase() {
  // Change this to your Render/AWS URL in production
  return localStorage.getItem("API_BASE") || "http://localhost:8080";
}

export async function api(path, method="GET", body=null) {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = "Bearer " + token;
  const res = await fetch(apiBase() + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  if (!res.ok) {
    const data = await res.json().catch(()=>({error:"Unknown"}));
    throw new Error(data.error || "Request failed");
  }
  return res.json();
}

export function logout() { localStorage.clear(); window.location.href = "/index.html"; }

export function guard(role) {
  const have = localStorage.getItem("role");
  if (have !== role) window.location.href = "/index.html";
}

export function fmtTime(ts) { const d = new Date(ts); return d.toLocaleString(); }
