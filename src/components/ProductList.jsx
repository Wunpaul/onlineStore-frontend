// src/components/ProductList.jsx
import { useState } from "react";
import ProductCard from "./ProductCard";
import { addItemToCart } from "../api/cartApi";

export default function ProductList({ products }) {
  const [loadingId, setLoadingId] = useState(null);
  const [message, setMessage] = useState("");

  const handleAddToCart = async (product) => {
    try {
      setLoadingId(product.id);
      setMessage("");
      const updatedCart = await addItemToCart(product.id, 1);
      console.log("Cart updated:", updatedCart);
      setMessage(`✅ ${product.name} added to cart!`);
    } catch (error) {
      console.error("Add to cart failed:", error);
      if (error.response?.status === 403) {
        setMessage("⚠️ You must be logged in to add items.");
      } else {
        setMessage("❌ Failed to add item to cart.");
      }
    } finally {
      setLoadingId(null);
      setTimeout(() => setMessage(""), 3000); // clear message after 3s
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      {message && <p className="mb-4 text-sm text-center">{message}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            disabled={loadingId === product.id}
          />
        ))}
      </div>
    </div>
  );
}
