const API_URL = "http://localhost:5000/api/v1/users";

import axios from "axios";

// get users (pagination)
export const getUsers = async (page = 1, limit = 5) => {
  const res = await fetch(`${API_URL}?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to search users");
  return res.json();
};

// get stats
export const getStats = async () => {
  const res = await fetch(`${API_URL}/status`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
};

// add new user
export const addUser = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add user");
  return res.json();
};

// update existing user
export const updateUser = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
};

// delete user
export const deleteUser = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete user");
  return res.json();
};
export const searchUsers = async (query, page = 1, limit = 5) => {
  const res = await fetch(`${API_URL}/search/${encodeURIComponent(query)}?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to search users");
  return res.json();
};