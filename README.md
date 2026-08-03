# 📦 Inventory Management App

A simple, beginner-friendly full-stack inventory manager.

- **Frontend:** React.js (Vite) + Axios
- **Backend:** FastAPI (Python) + SQLAlchemy + Pydantic
- **Database:** MySQL

Add items, see them in a dashboard table with live summary cards, and delete
them — all backed by a real MySQL database.

---

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py        # FastAPI app, CORS, table creation
│   │   ├── database.py    # SQLAlchemy engine + session
│   │   ├── models.py      # ORM model (Item)
│   │   ├── schemas.py     # Pydantic request/response models
│   │   └── routes.py      # POST / GET / DELETE endpoints
│   ├── requirements.txt
│   ├── .env.example
│   └── .env               # <-- configure your MySQL connection here
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ItemForm.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   └── ItemTable.jsx
│   │   ├── api.js         # Axios calls to the backend
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── database/
    └── schema.sql         # Optional SQL to create DB + table
```

---

## Prerequisites

- **Python 3.10+**
- **Node.js 18+** (includes npm)
- **MySQL 8+** running locally (or accessible remotely)

---

## 1. Database Setup

Start MySQL, then create the database and table. You have two options:

**Option A — run the SQL script:**

```bash
mysql -u root -p < database/schema.sql
```

**Option B — do nothing.** The backend auto-creates the `items` table on
startup. You only need the `inventory_db` database to exist:

```sql
CREATE DATABASE inventory_db;
```

---

## 2. Backend Setup (FastAPI)

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

- **Windows (PowerShell):** `venv\Scripts\Activate.ps1`
- **macOS / Linux:** `source venv/bin/activate`

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your database connection. Copy the example env file and edit it:

```bash
cp .env.example .env
```

Open `.env` and set your real MySQL username, password, host, and port:

```
DATABASE_URL=mysql+pymysql://root:yourpassword@localhost:3306/inventory_db
```

Run the backend:

```bash
uvicorn app.main:app --reload
```

The API is now live at **http://localhost:8000**
Interactive docs: **http://localhost:8000/docs**

---

## 3. Frontend Setup (React + Vite)

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

The app is now live at **http://localhost:5173**

> The frontend calls the backend at `http://localhost:8000`. If your backend
> runs elsewhere, update `API_BASE_URL` in `frontend/src/api.js`.

---

## API Reference

| Method | Endpoint       | Description        |
| ------ | -------------- | ------------------ |
| POST   | `/items`       | Create a new item  |
| GET    | `/items`       | List all items     |
| DELETE | `/items/{id}`  | Delete an item     |

**Create item — request body:**

```json
{
  "name": "Keyboard",
  "cost": 1200,
  "quantity": 3
}
```

---

## Quick Run Reference

Two terminals, one for each service:

```bash
# Terminal 1 — backend
cd backend && uvicorn app.main:app --reload
```

```bash
# Terminal 2 — frontend
cd frontend && npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## Notes

- **CORS** is pre-configured for the Vite dev server (`localhost:5173`).
- Currency is displayed with a `₹` symbol in the UI — change it in
  `SummaryCards.jsx` and `ItemTable.jsx` if you prefer a different symbol.
- This project favors simplicity over production hardening (no auth, no
  migrations). It's meant as a clean starting point.
