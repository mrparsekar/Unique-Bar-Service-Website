// src/pages/admin/RequireAdmin.jsx
import { Navigate, useLocation } from "react-router-dom";

export default function RequireAdmin({ children }) {
  const token = localStorage.getItem("ubs_token");
  const location = useLocation();

  if (!token) {
    // Not logged in → redirect to login
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Logged in → show protected page
  return children;
}
