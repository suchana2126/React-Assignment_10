import { Search, X } from "lucide-react";

function SearchBar({ search, setSearch, onSearch, loading }) {
  return (
    <form
      className="search-bar"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <Search size={20} className="search-bar-icon" />

      <input
        type="text"
        placeholder="Search for your favourite movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search && (
        <button
          type="button"
          className="search-clear"
          onClick={() => setSearch("")}
        >
          <X size={18} />
        </button>
      )}

      <button type="submit" className="search-submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;