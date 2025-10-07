// src/auth/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(
    () => JSON.parse(localStorage.getItem("customer")) || null
  );

  useEffect(() => {
    // Keep localStorage in sync with state
    if (customer) {
      localStorage.setItem("customer", JSON.stringify(customer));
    } else {
      localStorage.removeItem("customer");
      localStorage.removeItem("token");
    }
  }, [customer]);

  const login = (token, customerObj) => {
    localStorage.setItem("token", token);
    setCustomer(customerObj);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("customer");
    setCustomer(null);
    // optionally redirect from here or let UI do it
  };

  return (
    <AuthContext.Provider value={{ customer, setCustomer, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
