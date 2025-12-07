import { useState } from "react";
import axios from "axios";
import "../../styles/user/contact.css";

const API_BASE = "http://localhost:5000/api";
const WHATSAPP_NUMBER = "918275054563";

const EVENT_TYPES = [
  "Beach Wedding",
  "Villa Party",
  "Corporate Event",
  "Birthday Celebration",
  "Anniversary Party",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: EVENT_TYPES[0],
    dateLocation: "",
    guests: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function buildWhatsAppText() {
    const lines = [
      "Hi Unique Bar Service! 🌴",
      "",
      "I'd like to book a bar setup:",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Event: ${form.eventType}`,
      form.dateLocation && `Date & Location: ${form.dateLocation}`,
      form.guests && `Guests: ${form.guests}`,
      "",
      form.message && `Details: ${form.message}`,
      "",
      "Looking forward to hearing from you!",
    ].filter(Boolean);

    return lines.join("\n");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatusMsg("");
    setErrorMsg("");

    try {
      await axios.post(`${API_BASE}/enquiries`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        eventType: form.eventType,
        dateLocation: form.dateLocation,
        guests: form.guests ? Number(form.guests) : undefined,
        message: form.message,
      });

      const text = encodeURIComponent(buildWhatsAppText());
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      window.open(waUrl, "_blank");

      setStatusMsg("Enquiry sent successfully! WhatsApp chat opened. We'll get back to you soon! 🎉");
      setForm({
        name: "",
        email: "",
        phone: "",
        eventType: EVENT_TYPES[0],
        dateLocation: "",
        guests: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again or contact us directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <h1 className="section-title text-center">Get in Touch</h1>
          <p className="section-subtitle text-center">
            Let's plan your perfect Goan bar experience together
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-container">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label>Phone / WhatsApp *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="form-group">
                <label>Event Type *</label>
                <select
                  name="eventType"
                  value={form.eventType}
                  onChange={handleChange}
                >
                  {EVENT_TYPES.map((et) => (
                    <option key={et} value={et}>
                      {et}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Event Date & Location</label>
                <input
                  type="text"
                  name="dateLocation"
                  value={form.dateLocation}
                  onChange={handleChange}
                  placeholder="e.g., Dec 25, 2025 - North Goa"
                />
              </div>

              <div className="form-group">
                <label>Expected Guests</label>
                <input
                  type="number"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="Approx. number"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Additional Details</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell us about your event, special requests, or any questions..."
              />
            </div>

            {statusMsg && (
              <div className="success-msg">{statusMsg}</div>
            )}

            {errorMsg && (
              <div className="error-msg">{errorMsg}</div>
            )}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Sending..." : "Send Enquiry & Open WhatsApp"}
            </button>
          </form>

          <div className="contact-info">
            <h3>💬 Direct Contact</h3>
            <p>
              Prefer to reach out directly? Send us a message on WhatsApp!
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              WhatsApp: +91 82750 54563
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
