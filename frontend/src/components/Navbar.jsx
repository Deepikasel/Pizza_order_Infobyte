import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🍕 PizzaCraft</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/login" >Login</Link>
           <Link to="/register" >Register</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/build">Build Pizza</Link>
        <Link to="/orders">Orders</Link>
      </div>
    </nav>
  );
}
