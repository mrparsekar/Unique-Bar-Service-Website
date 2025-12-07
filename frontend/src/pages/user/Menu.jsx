import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/user/menu.css";

const API_BASE = "http://localhost:5000/api";

export default function Menu() {
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDrinks() {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${API_BASE}/drinks`);
        setDrinks(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load drinks. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchDrinks();
  }, []);

  return (
    <section className="section" style={{ paddingTop: '6rem' }}>
      <div className="container">
        <h2 className="section-title text-center">Drinks Menu</h2>
        <p className="section-subtitle text-center">
          Cocktails, mocktails, Goan specials and more – curated for your event
        </p>

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading drinks menu...</p>
          </div>
        )}
        
        {error && (
          <div className="empty-state">
            <div className="empty-state-icon">⚠️</div>
            <p>{error}</p>
          </div>
        )}
        
        {!loading && !error && drinks.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">🍹</div>
            <p>No drinks available yet. Check back soon!</p>
          </div>
        )}
        
        {!loading && !error && drinks.length > 0 && (
          <div className="menu-grid">
            {drinks.map((drink) => (
              <div key={drink._id} className="menu-card">
                {drink.image && (
                  <div className="menu-card-image">
                    <img src={drink.image} alt={drink.name} loading="lazy" />
                  </div>
                )}
                <div className="menu-card-content">
                  <div className="menu-card-header">
                    <h3 className="menu-card-name">{drink.name}</h3>
                    {drink.category && (
                      <span className="badge">{drink.category}</span>
                    )}
                  </div>
                  {drink.description && (
                    <p className="menu-card-desc">{drink.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
