import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "./AdminLayout";
import "../../styles/admin/dashboard.css";

const API_BASE = "http://localhost:5000/api";

export default function AdminClients() {
  const [enquiries, setEnquiries] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("ubs_token");

  useEffect(() => {
    loadClients();
  }, [token]);

  async function loadClients() {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/enquiries`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      const allEnquiries = res.data || [];
      setEnquiries(allEnquiries);

      // Group by email to get unique clients
      const clientsMap = {};
      allEnquiries.forEach(enq => {
        if (!clientsMap[enq.email]) {
          clientsMap[enq.email] = {
            email: enq.email,
            name: enq.name,
            phone: enq.phone,
            bookings: [],
            totalBookings: 0,
            completedBookings: 0,
            firstContact: enq.createdAt,
            lastContact: enq.createdAt,
          };
        }
        clientsMap[enq.email].bookings.push(enq);
        clientsMap[enq.email].totalBookings++;
        if (enq.status === 'completed') {
          clientsMap[enq.email].completedBookings++;
        }
        // Update last contact if this is more recent
        if (new Date(enq.createdAt) > new Date(clientsMap[enq.email].lastContact)) {
          clientsMap[enq.email].lastContact = enq.createdAt;
        }
      });

      setClients(Object.values(clientsMap));
    } catch (err) {
      console.error("Failed to load clients", err);
    } finally {
      setLoading(false);
    }
  }

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone.includes(searchTerm)
  );

  return (
    <AdminLayout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">Clients</h2>
            <p className="dashboard-subtitle">
              Manage your client database and booking history
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search clients by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        {/* Stats Summary */}
        <div className="clients-stats">
          <div className="client-stat">
            <span className="stat-number">{clients.length}</span>
            <span className="stat-text">Total Clients</span>
          </div>
          <div className="client-stat">
            <span className="stat-number">{enquiries.length}</span>
            <span className="stat-text">Total Bookings</span>
          </div>
          <div className="client-stat">
            <span className="stat-number">
              {clients.reduce((sum, c) => sum + c.completedBookings, 0)}
            </span>
            <span className="stat-text">Completed Events</span>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading clients...</p>
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <p>No clients found</p>
          </div>
        ) : (
          <div className="clients-grid">
            {filteredClients.map((client) => (
              <div key={client.email} className="client-card">
                <div className="client-card-header">
                  <div className="client-avatar">
                    {client.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="client-info">
                    <h3 className="client-card-name">{client.name}</h3>
                    <div className="client-contact">
                      <span>📧 {client.email}</span>
                      <span>📞 {client.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="client-stats-row">
                  <div className="client-stat-item">
                    <div className="stat-item-value">{client.totalBookings}</div>
                    <div className="stat-item-label">Total Bookings</div>
                  </div>
                  <div className="client-stat-item">
                    <div className="stat-item-value">{client.completedBookings}</div>
                    <div className="stat-item-label">Completed</div>
                  </div>
                  <div className="client-stat-item">
                    <div className="stat-item-value">
                      {client.totalBookings - client.completedBookings}
                    </div>
                    <div className="stat-item-label">Pending</div>
                  </div>
                </div>

                <div className="client-timeline">
                  <div className="timeline-item">
                    <span className="timeline-label">First Contact:</span>
                    <span className="timeline-date">
                      {new Date(client.firstContact).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="timeline-item">
                    <span className="timeline-label">Last Contact:</span>
                    <span className="timeline-date">
                      {new Date(client.lastContact).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="client-bookings-list">
                  <div className="bookings-list-header">Recent Bookings</div>
                  {client.bookings.slice(0, 3).map((booking, idx) => (
                    <div key={idx} className="booking-item-small">
                      <span className="booking-event">{booking.eventType}</span>
                      <span className={`status-badge-sm status-${booking.status || 'received'}`}>
                        {booking.status || 'received'}
                      </span>
                    </div>
                  ))}
                  {client.bookings.length > 3 && (
                    <div className="more-bookings">
                      +{client.bookings.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
