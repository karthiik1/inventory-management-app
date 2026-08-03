// SummaryCards: three cards showing aggregate stats across all items.
// Values are derived (computed) from the items array passed in as props.

import styles from "./SummaryCards.module.css";

function SummaryCards({ items }) {
  // Total number of distinct items (rows in the table).
  const totalItems = items.length;

  // Sum of all quantities.
  const totalQuantity = items.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  // Sum of (cost * quantity) across all items.
  const totalValue = items.reduce(
    (sum, item) => sum + Number(item.cost) * Number(item.quantity),
    0
  );

  const cards = [
    { label: "Total Items", value: totalItems },
    { label: "Total Quantity", value: totalQuantity },
    { label: "Total Inventory Value", value: `₹${totalValue.toFixed(2)}` },
  ];

  return (
    <div className={styles.cards}>
      {cards.map((card) => (
        <div key={card.label} className={styles.card}>
          <span className={styles.value}>{card.value}</span>
          <span className={styles.label}>{card.label}</span>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
