import { X, Star, CalendarDays, Clock, Film, Heart } from "lucide-react";

function MovieDetails({ movie, onClose, isFavorite, onToggleFavorite }) {
  if (!movie) return null;

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/400x600/171522/ffffff?text=No+Poster";

  return (
    <div className="details-overlay" onClick={onClose}>
      <div className="details-modal" onClick={(e) => e.stopPropagation()}>
        <button className="details-close" onClick={onClose}>
          <X size={23} />
        </button>

        <div className="details-layout">
          <img
            src={poster}
            alt={movie.Title}
            className="details-poster"
          />

          <div className="details-content">
            <span className="details-label">CINEVERSE EXCLUSIVE</span>

            <h2>{movie.Title}</h2>

            <div className="details-meta">
              <span><CalendarDays size={15} /> {movie.Year}</span>
              <span><Film size={15} /> {movie.Rated || movie.Type}</span>
              <span><Clock size={15} /> {movie.Runtime || "N/A"}</span>
            </div>

            <div className="details-rating">
              <Star size={23} fill="currentColor" />
              <strong>{movie.imdbRating || "N/A"}</strong>
              <span>IMDb Rating</span>
            </div>

            <p className="details-plot">
              {movie.Plot || "Movie description is not available."}
            </p>

            <div className="details-extra">
              <p><strong>Genre:</strong> {movie.Genre || "N/A"}</p>
              <p><strong>Director:</strong> {movie.Director || "N/A"}</p>
              <p><strong>Cast:</strong> {movie.Actors || "N/A"}</p>
              <p><strong>Language:</strong> {movie.Language || "N/A"}</p>
            </div>

            <button
              className="details-favorite"
              onClick={() => onToggleFavorite(movie)}
            >
              <Heart
                size={18}
                fill={isFavorite ? "currentColor" : "none"}
              />
              {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;