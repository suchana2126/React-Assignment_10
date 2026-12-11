import { Search, Play, Sparkles } from "lucide-react";

function Hero({ search, setSearch, onSearch }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-background"></div>

      <div className="hero-content">
        <span className="hero-badge">
          <Sparkles size={15} /> YOUR PERSONAL CINEMA
        </span>

        <h1>
          Every movie has
          <br />
          a <span>universe.</span>
        </h1>

        <p>
          Discover unforgettable stories, explore legendary films,
          and find your next favourite movie.
        </p>

        <form
          className="hero-search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <Search size={21} />

          <input
            type="text"
            placeholder="Search movies, titles, stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            Explore <Play size={15} fill="currentColor" />
          </button>
        </form>

        <div className="hero-caption">
          <span className="caption-line"></span>
          <span>FIND YOUR NEXT GREAT WATCH</span>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="hero-glow"></div>
        <div className="hero-circle">C</div>
        <span className="hero-star star-one">✦</span>
        <span className="hero-star star-two">✧</span>
      </div>
    </section>
  );
}

export default Hero;