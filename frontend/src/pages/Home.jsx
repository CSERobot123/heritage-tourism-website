import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Castle,
  Church,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
} from "lucide-react";

import SearchBar from "../components/SearchBar";
import PlaceCard from "../components/PlaceCard";

import { districtsList } from "../data/places";
import { getPlaces } from "../services/placeService";


function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const data = await getPlaces();

        const formattedPlaces = data.map((place) => ({
          ...place,
          id: place._id || place.id,
          shortDescription:
            place.shortDescription || place.description || "",
          rating: place.rating ?? 0,
        }));

        setPlaces(formattedPlaces);
      } catch (error) {
        console.error("Failed to load places:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (term) => {
    if (term.trim()) {
      navigate(`/explore?search=${encodeURIComponent(term)}`);
    }
  };


  const categories = [
    {
      name: "Forts",
      icon: <Castle size={22} />,
      text: "Historic walls & stories",
    },
    {
      name: "Temples",
      icon: <Church size={22} />,
      text: "Sacred architecture",
    },
    {
      name: "Nature",
      icon: <Compass size={22} />,
      text: "Lakes & landscapes",
    },
    {
      name: "Wildlife",
      icon: <Trees size={22} />,
      text: "Forests & biodiversity",
    },
    {
      name: "Culture",
      icon: <Sparkles size={22} />,
      text: "Living traditions",
    },
  ];

  return (
    <div className="home-page">

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheck size={15} />
            Digital Heritage Explorer of Vidarbha
          </div>

          <h1>
            Discover the
            <span> Soul of Vidarbha.</span>
          </h1>

          <p className="hero-description">
            Explore historic forts, sacred temples, wildlife,
            natural wonders and hidden cultural treasures across
            Vidarbha.
          </p>

          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onSearch={handleSearch}
          />

          <div className="hero-stats">
            <div>
              <strong>11</strong>
              <span>Districts</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Destinations</span>
            </div>

            <div>
              <strong>5</strong>
              <span>Experiences</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">START EXPLORING</span>
            <h2>Places worth discovering</h2>
          </div>

          <button
            className="text-button"
            onClick={() => navigate("/explore")}
          >
            View all places
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="places-grid">
  {loading ? (
    <p>Loading destinations...</p>
  ) : places.length > 0 ? (
    places.slice(0, 3).map((place) => (
      <PlaceCard key={place.id} place={place} />
    ))
  ) : (
    <p>No destinations available right now.</p>
  )}
</div>
      </section>

      {/* CATEGORIES */}
      <section className="section category-section">
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">FIND YOUR EXPERIENCE</span>
            <h2>Explore by interest</h2>
            <p>
              Choose what inspires you and discover places
              that match your travel mood.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button
                key={category.name}
                className="category-card"
                onClick={() =>
                  navigate(
                    `/explore?category=${encodeURIComponent(
                      category.name
                    )}`
                  )
                }
              >
                <div className="category-icon">
                  {category.icon}
                </div>

                <div>
                  <h3>{category.name}</h3>
                  <p>{category.text}</p>
                </div>

                <ArrowUpRight size={19} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* DISTRICTS */}
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE THE REGION</span>
            <h2>Travel across Vidarbha</h2>
          </div>
        </div>

        <div className="district-grid">
          {districtsList.map((district) => (
            <button
              key={district}
              onClick={() =>
                navigate(
                  `/explore?district=${encodeURIComponent(
                    district
                  )}`
                )
              }
              className="district-card"
            >
              <MapPin size={17} />
              <span>{district}</span>
              <ArrowUpRight size={15} />
            </button>
          ))}
        </div>
      </section>

      {/* WHY HERITAGE */}
      <section className="why-section">
        <div className="container why-grid">
          <div>
            <span className="eyebrow">WHY HERITAGE?</span>

            <h2>
              More than places.
              <br />
              Stories worth knowing.
            </h2>

            <p>
              Heritage brings together destinations, history,
              culture and natural beauty to make discovering
              Vidarbha easier and more meaningful.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate("/explore")}
            >
              Start exploring
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="why-features">
            <div className="why-card">
              <div className="why-icon">
                <Compass size={21} />
              </div>

              <div>
                <h3>Discover hidden gems</h3>
                <p>
                  Find destinations beyond the usual tourist
                  routes.
                </p>
              </div>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <MapPin size={21} />
              </div>

              <div>
                <h3>Explore by district</h3>
                <p>
                  Navigate Vidarbha destination by destination.
                </p>
              </div>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Users size={21} />
              </div>

              <div>
                <h3>Plan better trips</h3>
                <p>
                  Get useful information before visiting a place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;