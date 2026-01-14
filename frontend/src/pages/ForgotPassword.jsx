import { useState } from "react";
import API from "../api/axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submit = async () => {
    try {
      await API.post("/auth/forgot-password", { email });
      alert("Reset link sent to your email");
    } catch {
      alert("User not found");
    }
  };

  return (
    <div className="auth-box">
      <h2>Forgot Password</h2>
      <input
        placeholder="Enter your email"
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={submit}>Send Reset Link</button>
    </div>
  );
}
