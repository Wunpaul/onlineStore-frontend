import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

/**

* Wrap any route that must be authenticated:
* <Route path="/cart" element={<ProtectedRoute><CartPage/></ProtectedRoute>} />
  */
  export default function ProtectedRoute({ children }) {
  const { token } = useAuth();
  const location = useLocation();

if (!token) {
// Redirect to login and keep the attempted location in state
return <Navigate to="/login" state={{ from: location }} replace />;
}

return children;
}
