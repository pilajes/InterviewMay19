import { useCallback, useEffect, useState } from "react";
import { createItem, fetchItems, updateItem } from "./api.js";

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadItems = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchItems();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      setError(null);
      const item = await createItem(trimmed);
      setItems((prev) => [...prev, item]);
      setName("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(item) {
    try {
      setError(null);
      const updated = await updateItem(item.id, { completed: !item.completed });
      setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Todo</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New task"
        />
        <button type="submit" disabled={!name.trim()}>
          Add
        </button>
      </form>
      {loading ? (
        <p className="empty">Loading...</p>
      ) : items.length === 0 ? (
        <p className="empty">No tasks yet.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id} className={item.completed ? "completed" : ""}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => handleToggle(item)}
              />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
