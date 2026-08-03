// ItemTable: renders all items in a table with a Delete action per row.
// Total Value per row is computed as cost * quantity.

import styles from "./ItemTable.module.css";

function ItemTable({ items, onDelete }) {
  if (items.length === 0) {
    return <p className={styles.empty}>No items yet. Add one above!</p>;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Item Name</th>
          <th>Cost</th>
          <th>Quantity</th>
          <th>Total Value</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>₹{Number(item.cost).toFixed(2)}</td>
            <td>{item.quantity}</td>
            <td>₹{(Number(item.cost) * Number(item.quantity)).toFixed(2)}</td>
            <td>
              <button
                className={styles.deleteButton}
                onClick={() => onDelete(item.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ItemTable;
