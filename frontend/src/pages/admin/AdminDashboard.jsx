import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AdminLayout from "./AdminLayout";
import "../../styles/admin/dashboard.css";

const API_BASE = "http://localhost:5000/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEnquiries: 0,
    receivedBookings: 0,
    completedBookings: 0,
    totalClients: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("ubs_token");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);

        const enquiriesRes = await axios.get(`${API_BASE}/enquiries`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const enquiries = enquiriesRes.data || [];
        const received = enquiries.filter(e => e.status === "received").length;
        const completed = enquiries.filter(e => e.status === "completed").length;
        
        // Get unique clients (by email)
        const uniqueClients = new Set(enquiries.map(e => e.email));

        setStats({
          totalEnquiries: enquiries.length,
          receivedBookings: received,
          completedBookings: completed,
          totalClients: uniqueClients.size,
        });

        // Get 5 most recent enquiries
        setRecentEnquiries(enquiries.slice(0, 5));
      } catch (err) {
        console.error("Failed to load dashboard", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, [token]);

  return (
    <AdminLayout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">Overview</h2>
            <p className="dashboard-subtitle">
              Welcome back! Here's what's happening with your bar service.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="stats-grid">
              <div className="stat-card stat-card--primary">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <div className="stat-label">Total Enquiries</div>
                  <div className="stat-value">{stats.totalEnquiries}</div>
                </div>
              </div>

              <div className="stat-card stat-card--warning">
                <div className="stat-icon">📥</div>
                <div className="stat-content">
                  <div className="stat-label">Received Bookings</div>
                  <div className="stat-value">{stats.receivedBookings}</div>
                </div>
              </div>

              <div className="stat-card stat-card--success">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <div className="stat-label">Completed Bookings</div>
                  <div className="stat-value">{stats.completedBookings}</div>
                </div>
              </div>

              <div className="stat-card stat-card--info">
                <div className="stat-icon">👥</div>
                <div className="stat-content">
                  <div className="stat-label">Total Clients</div>
                  <div className="stat-value">{stats.totalClients}</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h3 className="section-heading">Quick Actions</h3>
              <div className="action-grid">
                <Link to="/admin/bookings" className="action-card">
                  <div className="action-icon">📋</div>
                  <div className="action-title">View All Bookings</div>
                  <div className="action-desc">Manage received & completed bookings</div>
                </Link>

                <Link to="/admin/clients" className="action-card">
                  <div className="action-icon">👤</div>
                  <div className="action-title">Manage Clients</div>
                  <div className="action-desc">View client list and details</div>
                </Link>
              </div>
            </div>

            {/* Recent Enquiries */}
            <div className="recent-section">
              <div className="recent-header">
                <h3 className="section-heading">Recent Enquiries</h3>
                <Link to="/admin/bookings" className="view-all-link">
                  View All →
                </Link>
              </div>

              {recentEnquiries.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <p>No enquiries yet</p>
                </div>
              ) : (
                <div className="enquiries-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Client</th>
                        <th>Event Type</th>
                        <th>Guests</th>
                        <th>Date & Location</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentEnquiries.map((enq) => (
                        <tr key={enq._id}>
                          <td>
                            <div className="client-cell">
                              <div className="client-name">{enq.name}</div>
                              <div className="client-email">{enq.email}</div>
                            </div>
                          </td>
                          <td>{enq.eventType}</td>
                          <td>{enq.guests || "N/A"}</td>
                          <td>{enq.dateLocation || "Not specified"}</td>
                          <td>
                            <span className={`status-badge status-${enq.status || 'received'}`}>
                              {enq.status || 'received'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
