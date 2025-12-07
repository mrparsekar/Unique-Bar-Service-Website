import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/admin/drinks.css";

const API_BASE = "http://localhost:5000/api";

const CATEGORIES = [
  "Cocktail",
  "Mocktail",
  "Goan Special",
  "Beer",
  "Whiskey",
  "Rum",
  "Vodka",
  "Other",
];

export default function AdminDrinks() {
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    category: "Cocktail",
    subCategory: "",
    description: "",
    price: "",
    tags: "",
  });
  const [imageFile, setImageFile] = useState(null);

  const token = localStorage.getItem("ubs_token");

  async function loadDrinks() {
    try {
      setLoading(true);
      setErrorMsg("");
      const res = await axios.get(`${API_BASE}/drinks`);
      setDrinks(res.data || []);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to load drinks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDrinks();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleImageChange(e) {
    setImageFile(e.target.files[0] || null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("category", form.category);
      if (form.subCategory) fd.append("subCategory", form.subCategory);
      if (form.description) fd.append("description", form.description);
      if (form.price) fd.append("price", form.price);
      if (form.tags) fd.append("tags", form.tags);
      fd.append("isFeatured", false);
      if (imageFile) fd.append("image", imageFile);

      await axios.post(`${API_BASE}/drinks`, fd, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setForm({
        name: "",
        category: "Cocktail",
        subCategory: "",
        description: "",
        price: "",
        tags: "",
      });
      setImageFile(null);

      await loadDrinks();
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to save drink.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this drink?")) return;
    try {
      await axios.delete(`${API_BASE}/drinks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      await loadDrinks();
    } catch (err) {
      console.error(err);
      alert("Failed to delete drink.");
    }
  }

  return (
    <>
      {/* Add form card */}
      <div className="admin-card">
        <h3 style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>
          Add New Drink
        </h3>

        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "0.7rem" }}
        >
          <AdminField label="Name">
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Goan Sunset Spritz"
              value={form.name}
              onChange={handleChange}
            />
          </AdminField>

          <div
            style={{
              display: "grid",
              gap: "0.6rem",
              gridTemplateColumns: "1fr",
            }}
          >
            <AdminField label="Category">
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </AdminField>

            <AdminField label="Sub Category (optional)">
              <input
                type="text"
                name="subCategory"
                placeholder="e.g. Feni-based, Gin, Whiskey"
                value={form.subCategory}
                onChange={handleChange}
              />
            </AdminField>
          </div>

          <AdminField label="Description">
            <textarea
              name="description"
              placeholder="Short description of the drink"
              value={form.description}
              onChange={handleChange}
              rows={2}
            />
          </AdminField>

          <div
            style={{
              display: "grid",
              gap: "0.6rem",
              gridTemplateColumns: "1fr 1fr",
            }}
          >
            <AdminField label="Approx Price (optional)">
              <input
                type="number"
                name="price"
                placeholder="e.g. 350"
                value={form.price}
                onChange={handleChange}
              />
            </AdminField>

            <AdminField label="Tags (comma separated)">
              <input
                type="text"
                name="tags"
                placeholder="e.g. fruity, local, signature"
                value={form.tags}
                onChange={handleChange}
              />
            </AdminField>
          </div>

          <AdminField label="Image (optional)">
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </AdminField>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save Drink"}
          </button>

          {errorMsg && (
            <p style={{ color: "#ff8080", fontSize: "0.85rem" }}>{errorMsg}</p>
          )}
        </form>
      </div>

      {/* List card */}
      <div className="admin-card">
        <div
          style={{
            marginBottom: "0.6rem",
            display: "flex",
            justifyContent: "space-between",
            gap: "0.5rem",
            alignItems: "baseline",
          }}
        >
          <h3 style={{ fontSize: "1rem" }}>Current Menu Items</h3>
          {!loading && drinks.length > 0 && (
            <span
              style={{ fontSize: "0.75rem", color: "#b4b4b4" }}
            >{`${drinks.length} items`}</span>
          )}
        </div>

        {loading && <p>Loading drinks...</p>}
        {!loading && drinks.length === 0 && (
          <p style={{ color: "#b4b4b4", fontSize: "0.9rem" }}>
            No drinks yet. Use the form above to add items to the menu.
          </p>
        )}

        <div className="admin-drinks-grid">
          {drinks.map((drink) => (
            <div className="card" key={drink._id}>
              <div className="admin-drink-card-title-row">
                <div>
                  <span className="chip">
                    {drink.category || "Uncategorized"}
                  </span>
                  <h4 style={{ fontSize: "1rem", marginBottom: "0.1rem" }}>
                    {drink.name}
                  </h4>
                </div>
                {drink.price && (
                  <span
                    style={{
                      fontSize: "0.85rem",
                      color: "#ffd86b",
                    }}
                  >
                    ₹{drink.price}
                  </span>
                )}
              </div>

              {drink.description && (
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#b4b4b4",
                    marginTop: "0.2rem",
                    marginBottom: "0.3rem",
                  }}
                >
                  {drink.description}
                </p>
              )}

              {drink.tags && drink.tags.length > 0 && (
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "#8bd4ff",
                    marginBottom: "0.4rem",
                  }}
                >
                  {drink.tags.join(" · ")}
                </p>
              )}

              {drink.imageUrl && (
                <img
                  src={`http://localhost:5000${drink.imageUrl}`}
                  alt={drink.name}
                  style={{
                    marginTop: "0.2rem",
                    borderRadius: "10px",
                    maxHeight: "150px",
                    objectFit: "cover",
                    width: "100%",
                  }}
                />
              )}

              <div className="admin-drink-actions">
                <button
                  onClick={() => handleDelete(drink._id)}
                  className="btn btn-outline"
                  style={{ fontSize: "0.75rem", padding: "0.4rem 1rem" }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AdminField({ label, children }) {
  return (
    <label style={{ fontSize: "0.8rem", display: "block" }}>
      <span className="admin-field-label">{label}</span>
      <div className="admin-field-shell">{children}</div>
    </label>
  );
}
