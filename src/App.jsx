import { useEffect, useState } from "react";
import { Film, Sparkles, ArrowRight, Clapperboard } from "lucide-react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Favorites from "./components/Favorites";
import Pagination from "./components/Pagination";

import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cineverse-favorites")) || [];
    } catch {
      return [];
    }
  });

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchedTitle, setSearchedTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("cineverse-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const searchMovies = async (page = 1, query = search.trim()) => {
    if (!query) {
      setError("Please enter a movie name to search.");
      return;
    }

    if (!API_KEY) {
      setError("Please add your OMDb API key to the .env file.");
      return;
    }

    setLoading(true);
    setError("");
    setActiveTab("movies");
    setSelectedMovie(null);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search || []);
        setCurrentPage(page);
        setTotalPages(Math.ceil(Number(data.totalResults) / 10));
        setSearchedTitle(query);
      } else {
        setMovies([]);
        setTotalPages(1);
        setError(data.Error || "No movies found. Try another title.");
      }
    } catch {
      setError("Unable to connect. Please check your internet connection.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const viewMovieDetails = async (movie) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=full`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error || "Unable to load movie details.");
      }
    } catch {
      setError("Unable to load movie details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (movie) => {
    setFavorites((previousFavorites) => {
      const alreadyAdded = previousFavorites.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (alreadyAdded) {
        return previousFavorites.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...previousFavorites, movie];
    });
  };

  const isFavorite = (movie) =>
    favorites.some((item) => item.imdbID === movie.imdbID);

  const handleSearch = () => {
    searchMovies(1);
  };

  const handlePageChange = (page) => {
    searchMovies(page, searchedTitle);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favorites.length}
      />

      <main>
        {activeTab === "home" && (
          <>
            <Hero
              search={search}
              setSearch={setSearch}
              onSearch={handleSearch}
            />

            <section className="home-discover">
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">
                    <Sparkles size={15} /> YOUR CINEMA STARTS HERE
                  </span>
                  <h2>Explore the <span>Movieverse.</span></h2>
                  <p>Search for the movies you love and discover new favourites.</p>
                </div>

                <button
                  className="discover-button"
                  onClick={() => setActiveTab("movies")}
                >
                  Discover Movies <ArrowRight size={17} />
                </button>
              </div>

              <div className="home-feature">
                <div className="feature-icon">
                  <Clapperboard size={32} />
                </div>
                <div>
                  <h3>One search. Endless stories.</h3>
                  <p>Find movie posters, IMDb ratings, cast information and more.</p>
                </div>
                <Film className="feature-decoration" size={75} />
              </div>
            </section>
          </>
        )}

        {activeTab === "movies" && (
          <section className="discover-section">
            <div className="discover-heading">
              <span className="section-eyebrow">
                <Sparkles size={15} /> THE COLLECTION
              </span>
              <h1>Discover <span>Movies.</span></h1>
              <p>Find your next favourite story, one search at a time.</p>
            </div>

            <SearchBar
              search={search}
              setSearch={setSearch}
              onSearch={handleSearch}
              loading={loading}
            />

            {searchedTitle && (
              <div className="results-heading">
                <h2>Results for "{searchedTitle}"</h2>
                <span>{movies.length > 0 ? "Your search results" : ""}</span>
              </div>
            )}

            {loading && (
              <div className="loading-state">
                <div className="loader"></div>
                <p>Finding your next favourite movie...</p>
              </div>
            )}

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {!loading && movies.length > 0 && (
              <>
                <div className="movies-grid">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onViewDetails={viewMovieDetails}
                      isFavorite={isFavorite(movie)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}

            {!loading && !error && movies.length === 0 && (
              <div className="discover-empty">
                <Film size={48} />
                <h3>Your next movie is waiting.</h3>
                <p>Enter a movie title above to start exploring.</p>
              </div>
            )}
          </section>
        )}

        {activeTab === "favorites" && (
          <Favorites
            favorites={favorites}
            onViewDetails={viewMovieDetails}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Film size={20} /> CINEVERSE
        </div>
        <p>Made for movie lovers. Discover your universe.</p>
        <span>© 2026 CineVerse</span>
      </footer>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          isFavorite={isFavorite(selectedMovie)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
}

export default App;