
import { Link } from "react-router-dom";
import { ArrowUpRight, Star, MapPin } from "lucide-react";

function PlaceCard({ place }) {
  return (
    <article className="place-card">
      <div className="place-image-wrapper">
        {place.image && (
          
<img
  src={
    place.image?.startsWith("http")
      ? place.image
      : `https://heritage-tourism-website.onrender.com${place.image}`
  }
  alt={place.name}
  className="place-image"
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
/>

        )}

        <span className="place-category">
          {place.category}
        </span>

        {place.rating > 0 && (
          <span className="place-rating">
            <Star size={14} fill="currentColor" />
            {place.rating}
          </span>
        )}
      </div>

      <div className="place-content">
        <div className="place-location">
          <MapPin size={14} />
          {place.district}
        </div>

        <h3>{place.name}</h3>

        <p>
          {place.shortDescription || place.description}
        </p>

        <Link
          to={`/place/${place.id}`}
          className="place-link"
        >
          Discover place
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default PlaceCard;