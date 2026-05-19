const BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const { detail } = body;
    const message = Array.isArray(detail)
      ? detail.map((e) => e.msg).join(", ")
      : detail ?? `Request failed: ${response.status}`;
    throw new Error(message);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export function fetchItems() {
  return request("/items");
}

export function createItem(name) {
  return request("/items", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function updateItem(id, body) {
  return request(`/items/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
}
