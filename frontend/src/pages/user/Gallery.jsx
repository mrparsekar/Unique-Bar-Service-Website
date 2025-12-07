import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/user/gallery.css";

const API_BASE = "http://localhost:5000/api";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    async function fetchGallery() {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${API_BASE}/gallery`);
        setImages(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load gallery. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <section className="gallery-hero">
        <div className="container">
          <h1 className="section-title text-center">Event Gallery</h1>
          <p className="section-subtitle text-center">
            Moments from our beach weddings, villa parties, and celebrations across Goa
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Loading gallery...</p>
            </div>
          )}

          {error && (
            <div className="empty-state">
              <div className="empty-state-icon">⚠️</div>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && images.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">📸</div>
              <p>No gallery items yet. Check back soon for amazing event photos!</p>
            </div>
          )}

          {!loading && !error && images.length > 0 && (
            <div className="gallery-grid">
              {images.map((item) => (
                <div
                  key={item._id}
                  className="gallery-item"
                  onClick={() => openLightbox(item)}
                >
                  <img
                    src={`${API_BASE.replace('/api', '')}/uploads/${item.image}`}
                    alt={item.caption || "Gallery item"}
                    loading="lazy"
                  />
                  {item.caption && (
                    <div className="gallery-caption">
                      <p>{item.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            ×
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={`${API_BASE.replace('/api', '')}/uploads/${selectedImage.image}`}
              alt={selectedImage.caption || "Gallery item"}
            />
            {selectedImage.caption && (
              <p className="lightbox-caption">{selectedImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
