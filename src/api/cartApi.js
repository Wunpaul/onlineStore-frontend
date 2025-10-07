// src/api/cartApi.js
import api from "./axios";

// Add an item to the current user's cart
export async function addItemToCart(productId, quantity = 1) {
  const response = await api.post("/api/carts/items", {
    productId,
    quantity,
  });
  return response.data; // returns updated cart
}

// Fetch the current user's cart
export async function getMyCart() {
  const response = await api.get("/api/carts/me");
  return response.data;
}

// Clear the current user's cart
export async function clearMyCart() {
  await api.delete("/api/carts/me");
}
