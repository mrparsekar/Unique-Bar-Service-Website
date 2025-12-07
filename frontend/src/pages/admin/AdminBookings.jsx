import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "./AdminLayout";
import "../../styles/admin/dashboard.css";

const API_BASE = "http://localhost:5000/api";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all"); // all, received, completed
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const token = localStorage.getItem("ubs_token");

  useEffect(() => {
    loadBookings();
  }, [token]);

  async function loadBookings() {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/enquiries`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Normalize bookings - ensure all have a status field
      const normalizedBookings = (res.data || []).map(booking => ({
        ...booking,
        status: booking.status || "received"
      }));
      setBookings(normalizedBookings);
    } catch (err) {
      console.error("Failed to load bookings", err);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, newStatus) {
    try {
      setUpdating(id);
      await axios.patch(
        `${API_BASE}/enquiries/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Update local state
      setBookings(bookings.map(b => 
        b._id === id ? { ...b, status: newStatus } : b
      ));
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Failed to update booking status");
    } finally {
      setUpdating(null);
    }
  }

  const filteredBookings = bookings.filter(b => {
    if (filter === "all") return true;
    return b.status === filter;
  });

  const receivedCount = bookings.filter(b => b.status === "received").length;
  const completedCount = bookings.filter(b => b.status === "completed").length;

  return (
    <AdminLayout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">Bookings Management</h2>
            <p className="dashboard-subtitle">
              Track and manage all booking enquiries
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Bookings
            <span className="tab-count">{bookings.length}</span>
          </button>
          <button
            className={`filter-tab ${filter === "received" ? "active" : ""}`}
            onClick={() => setFilter("received")}
          >
            Received
            <span className="tab-count tab-count--warning">{receivedCount}</span>
          </button>
          <button
            className={`filter-tab ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed
            <span className="tab-count tab-count--success">{completedCount}</span>
          </button>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading bookings...</p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No {filter !== "all" ? filter : ""} bookings found</p>
          </div>
        ) : (
          <div className="bookings-list">
            {filteredBookings.map((booking) => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <div>
                    <h3 className="booking-name">{booking.name}</h3>
                    <div className="booking-meta">
                      <span>📧 {booking.email}</span>
                      <span>📞 {booking.phone}</span>
                    </div>
                  </div>
                  <div className="booking-actions">
                    <span className={`status-badge status-${booking.status}`}>
                      {booking.status}
                    </span>
                    {booking.status === 'received' && (
                      <button
                        className="btn-mark-complete"
                        onClick={() => updateStatus(booking._id, 'completed')}
                        disabled={updating === booking._id}
                      >
                        {updating === booking._id ? 'Updating...' : 'Mark Complete'}
                      </button>
                    )}
                    {booking.status === 'completed' && (
                      <button
                        className="btn-mark-received"
                        onClick={() => updateStatus(booking._id, 'received')}
                        disabled={updating === booking._id}
                      >
                        {updating === booking._id ? 'Updating...' : 'Mark Received'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <div className="detail-label">Event Type</div>
                    <div className="detail-value">{booking.eventType}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Guests</div>
                    <div className="detail-value">{booking.guests || "Not specified"}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Date & Location</div>
                    <div className="detail-value">{booking.dateLocation || "Not specified"}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Submitted</div>
                    <div className="detail-value">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {booking.message && (
                  <div className="booking-message">
                    <div className="detail-label">Message</div>
                    <p>{booking.message}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
