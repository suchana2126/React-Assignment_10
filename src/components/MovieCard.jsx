import { Heart, Star, CalendarDays, Info } from "lucide-react";

function MovieCard({ movie, onViewDetails, isFavorite, onToggleFavorite }) {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/400x600/171522/ffffff?text=No+Poster";

  return (
    <article className="movie-card">
      <div className="movie-poster-wrapper">
        <img
          src={poster}
          alt={movie.Title}
          className="movie-poster"
          loading="lazy"
        />

        <button
          className={isFavorite ? "favorite-button selected" : "favorite-button"}
          onClick={() => onToggleFavorite(movie)}
          aria-label="Toggle favorite"
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <div className="poster-overlay">
          <button onClick={() => onViewDetails(movie)}>
            <Info size={17} /> View Details
          </button>
        </div>
      </div>

      <div className="movie-info">
        <span className="movie-type">{movie.Type || "Movie"}</span>
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>
            <CalendarDays size={14} /> {movie.Year}
          </span>

          {movie.imdbRating && (
            <span className="movie-rating">
              <Star size={14} fill="currentColor" /> {movie.imdbRating}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;