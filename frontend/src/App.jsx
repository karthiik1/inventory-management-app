// App: top-level component that owns the items state and wires everything
// together. It fetches items on mount and exposes add/delete handlers.

import { useEffect, useState } from "react";

import { createItem, deleteItem, fetchItems } from "./api.js";
import Dashboard from "./components/Dashboard.jsx";
import ItemForm from "./components/ItemForm.jsx";
import styles from "./App.module.css";

function App() {
  const [items, setItems] = useState([]);
  const [loadError, setLoadError] = useState("");

  // Load existing items once, when the component first mounts.
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await fetchItems();
      setItems(data);
      setLoadError("");
    } catch (err) {
      setLoadError("Could not load items. Make sure the backend is running.");
    }
  };

  // Add a new item, then update the UI so it appears immediately.
  const handleAdd = async (item) => {
    const created = await createItem(item);
    setItems((prev) => [...prev, created]);
  };

  // Delete an item from the database and remove it from the UI.
  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to delete item.");
    }
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>📦 Inventory Management</h1>
      </header>

      <main className={styles.main}>
        <ItemForm onAdd={handleAdd} />

        {loadError && <p className={styles.loadError}>{loadError}</p>}

        <Dashboard items={items} onDelete={handleDelete} />
      </main>
    </div>
  );
}

export default App;
