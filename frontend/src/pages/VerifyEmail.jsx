import { useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function VerifyEmail() {
  const { token } = useParams();

  useEffect(() => {
    API.get(`/auth/verify-email/${token}`)
      .then(() => alert("Email verified! You can login now"))
      .catch(() => alert("Invalid or expired link"));
  }, [token]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Verifying your email...</h2>
    </div>
  );
}
