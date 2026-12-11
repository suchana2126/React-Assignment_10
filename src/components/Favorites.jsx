import { Heart, Film } from "lucide-react";
import MovieCard from "./MovieCard";

function Favorites({ favorites, onViewDetails, onToggleFavorite }) {
  return (
    <section className="favorites-section">
      <div className="favorites-heading">
        <span className="favorites-icon">
          <Heart size={23} fill="currentColor" />
        </span>

        <div>
          <h2>My Favorites</h2>
          <p>Your personal collection of unforgettable movies.</p>
        </div>

        <span className="favorites-total">
          {favorites.length} Movies
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <Film size={55} />
          <h3>Your watchlist is waiting!</h3>
          <p>Add movies to your favorites and they'll appear here.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onViewDetails={onViewDetails}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;