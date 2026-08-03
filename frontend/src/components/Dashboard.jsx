// Dashboard: composes the summary cards and the items table.
// It receives items + the delete handler from App and passes them down.

import ItemTable from "./ItemTable.jsx";
import SummaryCards from "./SummaryCards.jsx";
import styles from "./Dashboard.module.css";

function Dashboard({ items, onDelete }) {
  return (
    <div className={styles.dashboard}>
      <SummaryCards items={items} />

      <h2 className={styles.title}>Inventory</h2>
      <ItemTable items={items} onDelete={onDelete} />
    </div>
  );
}

export default Dashboard;
