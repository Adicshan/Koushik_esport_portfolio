const BASE = import.meta.env.VITE_API_URL || "";

export async function getJSON(path) {
  const res = await fetch(`${BASE}/api${path}`);
  if (!res.ok) throw new Error("Could not load data.");
  return res.json();
}

export async function postJSON(path, body) {
  const res = await fetch(`${BASE}/api${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}