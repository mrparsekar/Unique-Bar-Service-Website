import { Link, useLocation, useNavigate } from "react-router-dom";
import "../../styles/admin/layout.css";

export default function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const email = localStorage.getItem("ubs_email") || "admin@uniquebarservice.com";

  function isActive(path) {
    return location.pathname.startsWith(path);
  }

  function handleLogout() {
    localStorage.removeItem("ubs_token");
    localStorage.removeItem("ubs_email");
    navigate("/admin/login");
  }

  return (
    <div className="admin-shell">
      {/* Top bar */}
      <div className="admin-topbar">
        <div className="admin-topbar-main">
          <div>
            <div className="admin-title">Admin Panel</div>
            <div className="admin-sub">
              Manage bookings, clients and content for Unique Bar Service.
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
            <span className="admin-user-pill">{email}</span>
            <button className="admin-btn-ghost" type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-nav">
          <Link
            to="/admin/dashboard"
            className={
              "admin-nav-link " +
              (isActive("/admin/dashboard") ? "admin-nav-link--active" : "")
            }
          >
            Overview
          </Link>
          <Link
            to="/admin/bookings"
            className={
              "admin-nav-link " +
              (isActive("/admin/bookings") ? "admin-nav-link--active" : "")
            }
          >
            Bookings
          </Link>
          <Link
            to="/admin/clients"
            className={
              "admin-nav-link " +
              (isActive("/admin/clients") ? "admin-nav-link--active" : "")
            }
          >
            Clients
          </Link>
          <Link
            to="/admin/gallery"
            className={
              "admin-nav-link " +
              (isActive("/admin/gallery") ? "admin-nav-link--active" : "")
            }
          >
            Gallery
          </Link>
        </div>

      {/* Content */}
      <div className="admin-content">{children}</div>
    </div>
  );
}