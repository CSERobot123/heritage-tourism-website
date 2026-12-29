import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  SearchX,
  X,
  ArrowUpDown
} from "lucide-react";

import PlaceCard from "../components/PlaceCard";
import { districtsList } from "../data/places";
import { getPlaces } from "../services/placeService";

const availableCategories = [
  "Historical",
  "Religious",
  "Natural",
  "Wildlife",
  "Cultural"
];

function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const district = searchParams.get("district") || "";
  const sort = searchParams.get("sort") || "default";

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getPlaces();

        const formattedPlaces = data.map((place) => ({
          ...place,
          id: place._id || place.id,
          shortDescription:
            place.shortDescription || place.description || "",
          rating: place.rating ?? 0
        }));

        setPlaces(formattedPlaces);
      } catch (err) {
        setError(
          "Unable to load destinations. Please check that the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);


  const availableDistricts = [
    ...new Set([
      ...districtsList,
      ...places.map((place) => place.district).filter(Boolean)
    ])
  ];

  const filteredPlaces = useMemo(() => {
    let result = places.filter((place) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        !search ||
        place.name?.toLowerCase().includes(searchText) ||
        place.district?.toLowerCase().includes(searchText) ||
        place.category?.toLowerCase().includes(searchText) ||
        place.shortDescription?.toLowerCase().includes(searchText);

      const matchesCategory =
        !category || place.category === category;

      const matchesDistrict =
        !district || place.district === district;

      return matchesSearch && matchesCategory && matchesDistrict;
    });

    if (sort === "rating-high") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "rating-low") {
      result.sort((a, b) => a.rating - b.rating);
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [places, search, category, district, sort]);

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasFilters =
    search || category || district || sort !== "default";

  return (
    <div className="explore-page">
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">DISCOVER VIDARBHA</span>

          <h1>Explore destinations</h1>

          <p>
            Find forts, temples, wildlife, nature and cultural
            experiences across Vidarbha.
          </p>
        </div>
      </section>

      <section className="container explore-layout">
        <aside className="filter-panel">
          <div className="filter-title">
            <SlidersHorizontal size={18} />
            <h3>Filters</h3>
          </div>

          <div className="filter-group">
            <label>Category</label>

            <select
              value={category}
              onChange={(e) =>
                updateFilter("category", e.target.value)
              }
            >
              <option value="">All categories</option>

              {availableCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>District</label>

            <select
              value={district}
              onChange={(e) =>
                updateFilter("district", e.target.value)
              }
            >
              <option value="">All districts</option>

              {availableDistricts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>
              <ArrowUpDown size={14} />
              Sort by
            </label>

            <select
              value={sort}
              onChange={(e) =>
                updateFilter("sort", e.target.value)
              }
            >
              <option value="default">Recommended</option>
              <option value="rating-high">Highest rated</option>
              <option value="rating-low">Lowest rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>

          {hasFilters && (
            <button className="clear-filter" onClick={clearFilters}>
              Clear all filters
            </button>
          )}
        </aside>

        <main className="explore-results">
          <div className="results-header">
            <div>
              <span>
                {filteredPlaces.length}{" "}
                {filteredPlaces.length === 1
                  ? "destination"
                  : "destinations"}{" "}
                found
              </span>

              {search && <strong> for "{search}"</strong>}
            </div>
          </div>

          {hasFilters && (
            <div className="active-filters">
              {search && (
                <button onClick={() => updateFilter("search", "")}>
                  Search: {search} <X size={14} />
                </button>
              )}

              {category && (
                <button onClick={() => updateFilter("category", "")}>
                  {category} <X size={14} />
                </button>
              )}

              {district && (
                <button onClick={() => updateFilter("district", "")}>
                  {district} <X size={14} />
                </button>
              )}
            </div>
          )}

          {loading ? (
            <div className="empty-state">
              <p>Loading destinations...</p>
            </div>
          ) : error ? (
            <div className="empty-state">
              <h2>Unable to load destinations</h2>
              <p>{error}</p>
              <button
                className="primary-button"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            </div>
          ) : filteredPlaces.length > 0 ? (
            <div className="places-grid explore-grid">
              {filteredPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <SearchX size={40} />

              <h2>No destinations found</h2>

              <p>
                Try another search term or remove some filters.
              </p>

              <button className="primary-button" onClick={clearFilters}>
                View all destinations
              </button>
            </div>
          )}
        </main>
      </section>
    </div>
  );
}

export default Explore;