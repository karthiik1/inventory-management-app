-- =====================================================================
-- Inventory Management - Database schema
-- Run this once in MySQL (e.g. `mysql -u root -p < database/schema.sql`)
-- to create the database and the items table.
--
-- Note: the FastAPI backend also auto-creates the table on startup,
-- so this script is optional if you prefer letting the app do it.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS inventory_db;

USE inventory_db;

CREATE TABLE IF NOT EXISTS items (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    name     VARCHAR(100)   NOT NULL,
    cost     DECIMAL(10, 2) NOT NULL,
    quantity INT            NOT NULL
);

-- Optional sample data (uncomment to insert):
-- INSERT INTO items (name, cost, quantity) VALUES
--   ('Keyboard', 1200.00, 3),
--   ('Mouse',     500.00, 5),
--   ('Monitor', 9500.00, 2);
