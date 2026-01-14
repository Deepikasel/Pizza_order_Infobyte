import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // TEMP login logic (replace with API later)
    if (email && password) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-page">
      {/* LEFT IMAGE */}
      <div className="login-image">
        <div className="overlay">
          <h1>🍕 Welcome Back</h1>
          <p>Login to build your perfect pizza experience</p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="login-form-container">
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <p className="link-text">
            Don’t have an account? <Link to="/register">Register</Link>
            <p>
  <a href="/forgot-password">Forgot Password?</a>
</p>

          </p>
        </form>
      </div>
    </div>
  );
}
