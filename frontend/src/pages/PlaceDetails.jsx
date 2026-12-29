
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Star,
  CheckCircle2
} from "lucide-react";

import { getPlaceById } from "../services/placeService";

function PlaceDetails() {
  const { id } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchPlace = async () => {
      setLoading(true);
      setError("");
      setPlace(null);

      try {
        const data = await getPlaceById(id);

        if (!cancelled) {
          setPlace({
            ...data,
            id: data._id || data.id,
            shortDescription:
              data.shortDescription || data.description,
            rating: data.rating || 0,
            highlights: Array.isArray(data.highlights)
              ? data.highlights
              : []
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.status === 404
              ? "This place was not found."
              : "Unable to load this place. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchPlace();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="not-found">
        <h2>Loading place details...</h2>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="not-found">
        <h1>{error || "Place not found"}</h1>
        <Link to="/explore" className="primary-button">
          Back to Explore
        </Link>
      </div>
    );
  }

  const mapQuery = encodeURIComponent(
    place.location || `${place.name}, ${place.district}, Maharashtra`
  );

  return (
    <div className="details-page">
      <section className="details-hero">
        <img
          src={place.image}
          alt={place.name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <div className="details-overlay"></div>

        <div className="details-hero-content container">
          <Link to="/explore" className="back-link">
            <ArrowLeft size={17} />
            Back to explore
          </Link>

          <div className="details-category">
            {place.category}
          </div>

          <h1>{place.name}</h1>

          <div className="details-meta">
            <span>
              <MapPin size={16} />
              {place.district}
            </span>

            {place.rating > 0 && (
              <span>
                <Star size={16} fill="currentColor" />
                {place.rating}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="container details-content">
        <div className="details-main">
          <span className="eyebrow">
            ABOUT THIS PLACE
          </span>

          <h2>Discover {place.name}</h2>

          <p className="details-description">
            {place.description}
          </p>

          {place.highlights.length > 0 && (
            <>
              <h3>Highlights</h3>

              <div className="highlights-grid">
                {place.highlights.map((highlight) => (
                  <div
                    className="highlight-item"
                    key={highlight}
                  >
                    <CheckCircle2 size={18} />
                    {highlight}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="details-sidebar">
          <div className="info-card">
            <span className="eyebrow">
              LOCATION
            </span>

            <h3>{place.district}</h3>

            <p>
              {place.location ||
                `${place.district}, Maharashtra`}
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="map-button"
            >
              Open in Google Maps
              <ArrowUpRight size={17} />
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}

export default PlaceDetails;
