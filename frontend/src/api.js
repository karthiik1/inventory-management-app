// Centralized API layer using Axios.
// All backend calls live here so components stay clean.

import axios from "axios";

// Base URL of the FastAPI backend. Change if your backend runs elsewhere.
const API_BASE_URL = "http://localhost:8000";
const api = axios.create({
  baseURL: API_BASE_URL,
});

// GET /items -> returns array of items
export const fetchItems = async () => {
  const response = await api.get("/items");
  return response.data;
};

// POST /items -> creates an item, returns the created item
export const createItem = async (item) => {
  const response = await api.post("/items", item);
  return response.data;
};

// DELETE /items/{id} -> deletes an item
export const deleteItem = async (id) => {
  await api.delete(`/items/${id}`);
};
