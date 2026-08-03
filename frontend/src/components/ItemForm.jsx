// ItemForm: controlled form for adding a new inventory item.
// Uses useState to track the three input fields.

import { useState } from "react";

import styles from "./ItemForm.module.css";

function ItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop the browser from reloading the page.
    setError("");

    // Basic validation.
    if (!name.trim() || cost === "" || quantity === "") {
      setError("Please fill in all fields.");
      return;
    }

    try {
      // Convert numeric fields from strings to numbers before sending.
      await onAdd({
        name: name.trim(),
        cost: parseFloat(cost),
        quantity: parseInt(quantity, 10),
      });

      // Reset the form on success.
      setName("");
      setCost("");
      setQuantity("");
    } catch (err) {
      setError("Failed to add item. Is the backend running?");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Add Item</h2>

      <div className={styles.fields}>
        <input
          className={styles.input}
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className={styles.input}
          type="number"
          placeholder="Cost"
          min="0"
          step="0.01"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />
        <input
          className={styles.input}
          type="number"
          placeholder="Quantity"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button className={styles.addButton} type="submit">
          Add Item
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}

export default ItemForm;
