import { Navigate } from "react-router-dom";
import React from "react";
export default function ProtectedRoute({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/" />;
}
