import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../styles/user/home.css";

const API_BASE = "http://localhost:5000/api";
const WHATSAPP_NUMBER = "918275054563";
const EVENT_TYPES = ["Beach Wedding", "Villa Party", "Corporate Event", "Birthday Celebration", "Anniversary Party", "Other"];

export default function Home() {
  const [galleryImages, setGalleryImages] = useState([]);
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

  useEffect(() => {
    // Fetch gallery images
    axios.get(`${API_BASE}/gallery`)
      .then(res => setGalleryImages(res.data.slice(0, 6))) // Show only 6 images
      .catch(err => console.error(err));
  }, []);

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

      setStatusMsg("Enquiry sent! WhatsApp chat opened. We'll get back to you soon! 🎉");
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
      setErrorMsg("Something went wrong. Please try WhatsApp directly.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* HERO SECTION */}
      <section className="section--hero" id="home">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-badge">🌴 Goa's Premium Bar Service</div>
          <h1 className="hero-title">
            Bringing the Beach<br />
            <span className="hero-highlight">To Your Celebration</span>
          </h1>
          <p className="hero-text">
            Authentic Goan cocktails, fresh coconuts, and premium spirits delivered to your event. 
            From beachside weddings to villa parties, we craft unforgettable bar experiences.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Book Your Bar
            </a>
            <a href="#our-story" className="btn btn-secondary">
              Our Story
            </a>
          </div>
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">🥥</span>
              <span>Fresh Coconuts</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🍹</span>
              <span>Goan Specials</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎉</span>
              <span>Custom Setups</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <h2 className="section-title text-center">Celebrations We Serve</h2>
          <p className="section-subtitle text-center">
            Premium bar experiences crafted for Goa's most memorable events
          </p>
          
          <div className="card-grid">
            <div className="card">
              <span className="card-icon">💒</span>
              <h3>Beach Weddings</h3>
              <p>
                Signature welcome drinks, sunset cocktails, and full bar setups that complement your 
                beachside ceremony. Coconut water bars and Feni stations included.
              </p>
            </div>
            <div className="card">
              <span className="card-icon">🏖️</span>
              <h3>Villa Parties</h3>
              <p>
                Transform your villa gathering with professional bartenders, tropical cocktails, 
                and authentic Goan beverages. Perfect for birthdays and celebrations.
              </p>
            </div>
            <div className="card">
              <span className="card-icon">💼</span>
              <h3>Corporate Events</h3>
              <p>
                Impress your team and clients with elegant bar setups, premium spirits, 
                and professional service for conferences and team offsites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="section story-section" id="our-story">
        <div className="container">
          <h2 className="section-title text-center">Our Story</h2>
          <p className="section-subtitle text-center">
            Born on Goa's beaches, crafted with passion
          </p>

          <div className="story-content-home">
            <div className="story-intro">
              <span className="story-icon-large">🌴</span>
              <h3>Goan Roots, Global Standards</h3>
              <p>
                What started as a small beachside bar service has grown into Goa's most trusted mobile bar experience. 
                We combine traditional Goan hospitality with modern mixology, bringing authentic coastal vibes to every event.
              </p>
            </div>

            <div className="story-values-home">
              <div className="value-item-home">
                <span className="value-icon-home">❤️</span>
                <h4>Authenticity</h4>
                <p>Real Goan ingredients, traditional recipes, genuine beach culture</p>
              </div>
              <div className="value-item-home">
                <span className="value-icon-home">⭐</span>
                <h4>Excellence</h4>
                <p>Professional bartenders, premium spirits, flawless execution</p>
              </div>
              <div className="value-item-home">
                <span className="value-icon-home">🌱</span>
                <h4>Sustainability</h4>
                <p>Eco-friendly practices, local sourcing, minimal waste</p>
              </div>
              <div className="value-item-home">
                <span className="value-icon-home">🤝</span>
                <h4>Community</h4>
                <p>Supporting local suppliers, creating memories together</p>
              </div>
            </div>

            <div className="story-cta-home">
              <Link to="/our-story" className="btn btn-secondary">
                Read Full Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section gallery-preview-section" id="gallery">
        <div className="container">
          <h2 className="section-title text-center">Event Gallery</h2>
          <p className="section-subtitle text-center">
            Moments from our recent celebrations across Goa
          </p>

          {galleryImages.length > 0 ? (
            <>
              <div className="gallery-preview-grid">
                {galleryImages.map((img) => (
                  <div key={img._id} className="gallery-preview-item">
                    <img 
                      src={`http://localhost:5000${img.imageUrl}`} 
                      alt={img.caption || 'Gallery image'} 
                      className="gallery-preview-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <div className="gallery-preview-caption">
                      <h4>{img.caption || 'Event Gallery'}</h4>
                    </div>
                  </div>
                ))}
              </div>
              <div className="gallery-preview-cta">
                <Link to="/gallery" className="btn btn-secondary">
                  View Full Gallery
                </Link>
              </div>
            </>
          ) : (
            <div className="gallery-preview-empty">
              <span className="empty-icon">📸</span>
              <p>Gallery photos coming soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-section">
        <div className="container">
          <h2 className="section-title text-center">The Goan Experience</h2>
          <p className="section-subtitle text-center">
            What makes our bar service authentic and unforgettable
          </p>
          
          <div className="card-grid">
            <div className="card">
              <h3>🥥 Fresh Coconut Bars</h3>
              <p>
                We source fresh coconuts daily and create signature coconut cocktails and refreshing 
                coconut water served straight from the shell.
              </p>
            </div>
            <div className="card">
              <h3>🌊 Local Feni & Kokum</h3>
              <p>
                Authentic Goan Feni and Kokum specials, traditional recipes passed down through 
                generations, reimagined for modern celebrations.
              </p>
            </div>
            <div className="card">
              <h3>🎨 Custom Beach Themes</h3>
              <p>
                Palm fronds, bamboo bars, seashell decor - we bring authentic Goan beach aesthetics 
                to every setup, no matter the venue.
              </p>
            </div>
            <div className="card">
              <h3>👨‍🍳 Expert Bartenders</h3>
              <p>
                Our team of professional bartenders specializes in tropical cocktails and 
                understands Goan hospitality inside out.
              </p>
            </div>
            <div className="card">
              <h3>🌴 Sustainable Practices</h3>
              <p>
                We use biodegradable straws, local ingredients, and eco-friendly setups to 
                protect Goa's beautiful environment.
              </p>
            </div>
            <div className="card">
              <h3>⚡ Full Service Setup</h3>
              <p>
                From glassware to ice, spirits to mixers - we handle everything so you can 
                enjoy your celebration stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section-home" id="contact">
        <div className="container">
          <h2 className="section-title text-center">Book Your Bar Experience</h2>
          <p className="section-subtitle text-center">
            Let's plan your perfect Goan celebration together
          </p>

          <div className="contact-home-wrapper">
            <form onSubmit={handleSubmit} className="contact-form-home">
              <div className="form-row">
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
              </div>

              <div className="form-row">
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
              </div>

              <div className="form-row">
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
                  rows={4}
                  placeholder="Tell us about your event, special requests, or any questions..."
                />
              </div>

              {statusMsg && <div className="success-msg">{statusMsg}</div>}
              {errorMsg && <div className="error-msg">{errorMsg}</div>}

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Sending..." : "Send Enquiry & Open WhatsApp"}
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  WhatsApp Directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
