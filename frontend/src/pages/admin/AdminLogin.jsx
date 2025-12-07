import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/layout.css";

const API_BASE = "http://localhost:5000/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("admin@uniquebarservice.com"); // default from .env
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password });

      localStorage.setItem("ubs_token", res.data.token);
      localStorage.setItem("ubs_email", res.data.email);

      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      setErrorMsg("Invalid credentials or server error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="admin-login-section">
      <div className="admin-login-container">
        <div className="admin-login-card">
          <div className="admin-login-header">
            <h2 className="admin-login-title">🔐 Admin Login</h2>
            <p className="admin-login-subtitle">
              Manage bookings, clients and your bar service
            </p>
          </div>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="admin-login-field">
            <label className="admin-login-label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="admin-login-input"
              placeholder="admin@uniquebarservice.com"
              required
            />
          </div>

          <div className="admin-login-field">
            <label className="admin-login-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="admin-login-input"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="admin-login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>

          {errorMsg && (
            <div className="admin-login-error">{errorMsg}</div>
          )}

          <div className="admin-login-hint">
            <p>Default credentials:</p>
            <p>📧 <code>admin@uniquebarservice.com</code></p>
            <p>🔑 <code>Admin@123</code></p>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
