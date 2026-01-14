import { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");

  const submit = async () => {
    try {
      await API.post(`/auth/reset-password/${token}`, { password });
      alert("Password reset successful. Login now.");
    } catch {
      alert("Invalid or expired link");
    }
  };

  return (
    <div className="auth-box">
      <h2>Reset Password</h2>
      <input
        type="password"
        placeholder="New password"
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={submit}>Reset Password</button>
    </div>
  );
}
