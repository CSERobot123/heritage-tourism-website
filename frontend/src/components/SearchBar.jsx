import { Search, MapPin } from "lucide-react";

function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-icon">
        <Search size={21} />
      </div>

      <input
        type="text"
        placeholder="Search forts, temples, wildlife, districts..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="search-location">
        <MapPin size={16} />
        Vidarbha
      </div>

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;