import { useState, useEffect } from "react";
import axios from "axios";
import AdminLayout from "./AdminLayout";
import "../../styles/admin/dashboard.css";

const API_BASE = "http://localhost:5000/api";

export default function AdminGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const token = localStorage.getItem("ubs_token");

  useEffect(() => {
    loadImages();
  }, []);

  async function loadImages() {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/gallery`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setImages(res.data || []);
    } catch (err) {
      console.error("Failed to load gallery", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Check if it's an image
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    try {
      setUploading(true);
      
      const formData = new FormData();
      formData.append('image', file);

      const res = await axios.post(
        `${API_BASE}/gallery`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setImages([res.data, ...images]);
      e.target.value = ''; // Reset input
      alert("Image uploaded successfully!");
    } catch (err) {
      console.error("Failed to upload image", err);
      alert("Failed to upload image. " + (err.response?.data?.message || "Please try again."));
    } finally {
      setUploading(false);
    }
  }

  async function deleteImage(id) {
    if (!confirm("Delete this image?")) return;

    try {
      setDeleting(id);
      await axios.delete(`${API_BASE}/gallery/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setImages(images.filter(img => img._id !== id));
    } catch (err) {
      console.error("Failed to delete image", err);
      alert("Failed to delete image");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <AdminLayout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">Gallery</h2>
            <p className="dashboard-subtitle">
              Add images to showcase on your website
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card stat-card--info">
            <div className="stat-icon">🖼️</div>
            <div className="stat-content">
              <div className="stat-label">Total Images</div>
              <div className="stat-value">{images.length}</div>
            </div>
          </div>
        </div>

        {/* Upload Button */}
        <div style={{ marginBottom: '2rem' }}>
          <input
            type="file"
            id="imageUpload"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
            disabled={uploading}
          />
          <label
            htmlFor="imageUpload"
            className="btn-mark-complete"
            style={{
              display: 'inline-block',
              width: 'auto',
              padding: '1rem 2rem',
              cursor: uploading ? 'not-allowed' : 'pointer',
              opacity: uploading ? 0.6 : 1,
              fontSize: '1.1rem',
              textAlign: 'center'
            }}
          >
            {uploading ? '📤 Uploading...' : '📸 Add Image from Phone'}
          </label>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading gallery...</p>
          </div>
        ) : images.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🖼️</div>
            <p>No images yet. Click the button above to add your first image!</p>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
            gap: '1.5rem',
            marginTop: '1.5rem'
          }}>
            {images.map((image) => (
              <div 
                key={image._id} 
                className="client-card"
                style={{ padding: '0', overflow: 'hidden', position: 'relative' }}
              >
                <div style={{ 
                  width: '100%', 
                  height: '250px', 
                  overflow: 'hidden',
                  background: 'rgba(0,0,0,0.3)'
                }}>
                  <img
                    src={`http://localhost:5000${image.imageUrl}`}
                    alt={image.title || 'Gallery image'}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    onError={(e) => {
                      console.error('Failed to load image:', image.imageUrl);
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div style={{ padding: '1rem' }}>
                  <div style={{ 
                    fontSize: '0.8rem', 
                    color: 'var(--text-muted)',
                    marginBottom: '0.75rem'
                  }}>
                    {new Date(image.createdAt).toLocaleDateString()}
                  </div>
                  <button
                    onClick={() => deleteImage(image._id)}
                    disabled={deleting === image._id}
                    style={{
                      width: '100%',
                      padding: '0.65rem',
                      background: 'rgba(255, 107, 74, 0.15)',
                      border: '1px solid rgba(255, 107, 74, 0.4)',
                      borderRadius: '8px',
                      color: '#FF6B4A',
                      fontWeight: '600',
                      cursor: deleting === image._id ? 'not-allowed' : 'pointer',
                      transition: 'all 0.25s',
                      fontSize: '0.9rem'
                    }}
                    onMouseEnter={(e) => {
                      if (deleting !== image._id) {
                        e.target.style.background = 'rgba(255, 107, 74, 0.25)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255, 107, 74, 0.15)';
                    }}
                  >
                    {deleting === image._id ? 'Deleting...' : '🗑️ Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
