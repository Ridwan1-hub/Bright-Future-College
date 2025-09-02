// src/routes.js
import { Navigate } from "react-router-dom"

export function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("authToken");
  return isLoggedIn ? children : <Navigate to="/" />;

}
