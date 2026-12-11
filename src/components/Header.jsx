import { Film, Heart, Home, Clapperboard } from "lucide-react";

function Header({ activeTab, setActiveTab, favoritesCount }) {
  return (
    <header className="header">
      <a href="#home" className="brand">
        <span className="brand-icon">
          <Film size={25} />
        </span>
        <span>CINE<span>VERSE</span></span>
      </a>

      <nav className="navigation">
        <button
          className={activeTab === "home" ? "nav-link active" : "nav-link"}
          onClick={() => setActiveTab("home")}
        >
          <Home size={17} /> Home
        </button>

        <button
          className={activeTab === "movies" ? "nav-link active" : "nav-link"}
          onClick={() => setActiveTab("movies")}
        >
          <Clapperboard size={17} /> Discover
        </button>

        <button
          className={activeTab === "favorites" ? "nav-link active" : "nav-link"}
          onClick={() => setActiveTab("favorites")}
        >
          <Heart size={17} /> My Favorites
          <span className="favorite-count">{favoritesCount}</span>
        </button>
      </nav>

      <div className="header-tag">YOUR MOVIE UNIVERSE</div>
    </header>
  );
}

export default Header;