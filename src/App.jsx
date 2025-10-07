// src/App.jsx
import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import api from "./api/axios";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [customer, setCustomer] = useState(
    JSON.parse(localStorage.getItem("customer")) || null
  );

  useEffect(() => {
    fetchProducts();
    if (customer) fetchCart();
  }, [customer]);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await api.get("/api/carts/me");
      setCartItems(res.data.cartItems || []);
    } catch (err) {
      console.error("Failed to fetch cart", err);
    }
  };

  const handleAddToCart = async (product) => {
    if (!customer) {
      alert("Please log in to add items to cart!");
      return;
    }
    try {
      await api.post(`/api/carts/me/items`, {
        productId: product.id,
        quantity: 1,
      });
      fetchCart();
    } catch (err) {
      console.error("Failed to add item", err);
    }
  };

  const handleCheckout = async () => {
    if (!customer) {
      alert("Please log in first!");
      return;
    }
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    try {
      const res = await api.post(`/api/orders/checkout/me`);
      alert(`✅ Order placed successfully! Order ID: ${res.data.id}`);
      fetchCart();
    } catch (err) {
      console.error("Checkout failed", err);
      alert("❌ Failed to place order. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("customer");
    setCustomer(null);
    window.location.href = "/login";
  };

  const ProtectedRoute = ({ children }) => {
    if (!customer) return <Navigate to="/login" />;
    return children;
  };

  return (
    <Router>
      <nav className="p-4 bg-purple-800 text-white flex justify-between items-center">
        <div>
          <Link to="/" className="mr-4">Home</Link>
          <Link to="/cart" className="mr-4">Cart</Link>
        </div>
        <div>
          {customer ? (
            <>
              <span className="mr-4">👋 Hi, {customer.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signup" className="mr-4">Signup</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-purple-900 flex flex-col items-center p-6">
              <h1 className="text-4xl font-bold text-white mb-6">Our Products</h1>
              <ProductList products={products} onAddToCart={handleAddToCart} />
            </div>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart cart={cartItems} onCheckout={handleCheckout} />
            </ProtectedRoute>
          }
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}
