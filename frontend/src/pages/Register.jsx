import React, { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import registerImage from "../assets/register.jpg";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/auth/register", form);
      alert("Registration Succesfully");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        {/* LEFT FORM */}
        <div className="register-form-container">
          <form className="register-form" onSubmit={handleRegister}>
            <h2>Create Account</h2>
            <p>Sign up now and start your journey with us!</p>

            <input
              type="text"
              placeholder="Name"
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              type="password"
              placeholder="Password"
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>

            <p className="link-text">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        <div className="register-image"></div>
      </div>
    </div>
  );
}
