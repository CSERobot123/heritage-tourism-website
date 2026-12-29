import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Compass
} from "lucide-react";

import { districtsList, places } from "../data/places";

function Districts() {
  const navigate = useNavigate();

  const getPlaceCount = (district) => {
    return places.filter(
      (place) => place.district === district
    ).length;
  };

  return (
    <div className="districts-page">

      <section className="page-header districts-header">
        <div className="container">
          <span className="eyebrow">THE REGION</span>

          <h1>Explore by district</h1>

          <p>
            Discover the unique heritage, culture and landscapes
            found across Vidarbha.
          </p>
        </div>
      </section>

      <section className="section container">

        <div className="district-intro">
          <div className="district-intro-icon">
            <Compass size={28} />
          </div>

          <div>
            <h2>11 districts. Countless stories.</h2>

            <p>
              Choose a district and start discovering the places
              waiting to be explored.
            </p>
          </div>
        </div>

        <div className="district-large-grid">
          {districtsList.map((district, index) => (
            <button
              key={district}
              className="district-large-card"
              onClick={() =>
                navigate(
                  `/explore?district=${encodeURIComponent(
                    district
                  )}`
                )
              }
            >
              <span className="district-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="district-large-content">
                <MapPin size={18} />

                <h3>{district}</h3>

                <p>
                  {getPlaceCount(district)} featured destination
                  {getPlaceCount(district) !== 1 ? "s" : ""}
                </p>
              </div>

              <ArrowRight size={19} />
            </button>
          ))}
        </div>

      </section>
    </div>
  );
}

export default Districts;