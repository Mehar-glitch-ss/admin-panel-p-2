// src/features/auth/ProtectedRoute.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token =
    useSelector((s) => s.auth.token) || localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
