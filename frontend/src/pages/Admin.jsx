import "./Admin.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  MapPin,
  LayoutDashboard
} from "lucide-react";
import {
  getPlaces,
  addPlace,
  updatePlace,
  deletePlace
} from "../services/placeService";

const emptyForm = {
  name: "",
  district: "",
  category: "Historical",
  description: "",
  location: "",
  image: ""
};

function Admin() {
  const [places, setPlaces] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

const handleLogout = () => {
  sessionStorage.removeItem("adminLoggedIn");
  sessionStorage.removeItem("adminToken");
  navigate("/login");
};

  const loadPlaces = async () => {
    try {
      setLoading(true);
      const data = await getPlaces();
      setPlaces(data);
      setError("");
    } catch {
      setError("Places load nahi hui. Backend check karo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlaces();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setSaving(true);
  setMessage("");
  setError("");

  try {
    if (editingId) {
      await updatePlace(editingId, form);
      setMessage("Place successfully updated!");
    } else {
      await addPlace(form);
      setMessage("Place successfully added!");
    }

    setForm(emptyForm);
    setEditingId(null);
    await loadPlaces();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Place save nahi hui. Please try again."
    );
  } finally {
    setSaving(false);
  }
};


  const handleEdit = (place) => {
    setEditingId(place._id);
    setForm({
      name: place.name || "",
      district: place.district || "",
      category: place.category || "Historical",
      description: place.description || "",
      location: place.location || "",
      image: place.image || ""
    });
    setMessage("Form mein place details load ho gayi hain.");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setError("");
  };

  
const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Kya tum sach mein is place ko delete karna chahti ho?"
  );

  if (!confirmed) return;

  setMessage("");
  setError("");

  try {
    await deletePlace(id);

    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }

    setMessage("Place successfully deleted!");
    await loadPlaces();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Place delete nahi hui. Please try again."
    );
  }
};


  return (
  <main className="admin-page">
    <section className="admin-header">
      <div>
        <span className="eyebrow">HERITAGE MANAGEMENT</span>
        <h1>Admin Dashboard</h1>
        <p>Manage your Vidarbha tourist destinations.</p>
      </div>

      <button
        type="button"
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>



        <div className="admin-total">
          <LayoutDashboard size={22} />
          <div>
            <strong>{places.length}</strong>
            <span>Total Places</span>
          </div>
        </div>
      </section>

      <section className="admin-form-card">
        <h2>
          <Plus size={21} />
          {editingId ? "Edit Place" : "Add New Place"}
        </h2>

        {message && <p role="status">{message}</p>}
        {error && <p role="alert">{error}</p>}

        <form onSubmit={handleSubmit} className="admin-form">
          <label>
            Place Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. Lonar Lake"
            />
          </label>

          <label>
            District
            <input
              name="district"
              value={form.district}
              onChange={handleChange}
              required
              placeholder="e.g. Buldhana"
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option>Historical</option>
              <option>Religious</option>
              <option>Natural</option>
              <option>Wildlife</option>
              <option>Cultural</option>
            </select>
          </label>

          <label>
            Location
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              required
              placeholder="City or location"
            />
          </label>

          <label className="admin-full-width">
            Image URL
            <input
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              required
              placeholder="https://heritage-tourism-website.onrender.com/images/lonar.jpg"
            />
          </label>

          <label className="admin-full-width">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Describe this destination..."
            />
          </label>

          <div className="admin-form-actions admin-full-width">
            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Place"
                  : "Add Place"}
            </button>

            {editingId && (
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-list-section">
        <h2>Manage Places</h2>

        {loading ? (
          <p>Loading places...</p>
        ) : places.length === 0 ? (
          <p>No places found.</p>
        ) : (
          <div className="admin-place-list">
            {places.map((place) => (
              <article
                className="admin-place-row"
                key={place._id}
              >
                <img src={place.image} alt={place.name} />

                <div className="admin-place-info">
                  <h3>{place.name}</h3>
                  <p>
                    <MapPin size={14} />
                    {place.district} · {place.category}
                  </p>
                </div>

                <div className="admin-place-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(place)}
                    aria-label={`Edit ${place.name}`}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(place._id)}
                    aria-label={`Delete ${place.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Admin;
