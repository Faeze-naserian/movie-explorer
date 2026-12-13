import React, { useState, useEffect } from "react";
function Home({
  popularmovies,
  favourite,
  setFavourite,
  star,
  interstllar,
  searchQuery,
}) {
  const [showDetails, setShowDetails] = useState(false);
  const featuredMovies = [
    {
      id: 0,
      title: "Interstellar",
      image: interstllar,
      rating: 9.2,
      description:
        "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
      genres: ["Adventure", "Drama", "Sci-Fi"],
    },
    {
      ...popularmovies[0],
      description: "Batman faces his greatest challenge in Gotham City.",
      genres: ["Action", "Crime", "Drama"],
    },
    {
      ...popularmovies[1],
      description: "A thief enters people's dreams to steal their secrets.",
      genres: ["Action", "Sci-Fi", "Thriller"],
    },
    {
      ...popularmovies[2],
      description:
        "An ordinary man forms an unexpected friendship that changes his life.",
      genres: ["Drama", "Thriller"],
    },
    {
      ...popularmovies[3],
      description:
        "A man experiences extraordinary events throughout his life.",
      genres: ["Drama", "Romance"],
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const currentMovie = featuredMovies[activeIndex];
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => {
        return (prevIndex + 1) % featuredMovies.length;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [featuredMovies.length]);

  const toggleFavourites = (movieId) => {
    if (favourite.includes(movieId)) {
      setFavourite(favourite.filter((id) => id !== movieId));
    } else {
      setFavourite([...favourite, movieId]);
    }
  };
  const filteredPopularMovies = popularmovies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  return (
    <div className="movies">
      <div className="main">
        <div className="movie-pic">
          <img src={interstllar} alt="" />
        </div>
        <div className="movie-description">
          <div className="movie-rate">
            <img src={star} alt="" />
            <p>9.2</p>
          </div>
          <h3>interstllar</h3>
          <p>
            {" "}
            A team expelorer travel throgh a wormhole in space in an ettempt to
            ensure humanity suevival
          </p>
          <div>
            <div className="movie-desc-label">
              <p>Adventure</p>
              <p>drama</p>
              <p>sci-fi</p>
            </div>

            <button
              className="detail-button"
              onClick={() => setShowDetails(true)}
            >
              View Details
            </button>
            {showDetails && (
              <div
                className="details-backdrop"
                onClick={() => setShowDetails(false)}
              >
                <section
                  className="movie-details"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="details-title"
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    className="close-details"
                    type="button"
                    aria-label="Close movie details"
                    onClick={() => setShowDetails(false)}
                  >
                    ×
                  </button>
                  <span className="details-eyebrow">FEATURED MOVIE</span>
                  <h2 id="details-title">Interstellar</h2>
                  <p>
                    A team of explorers travels through a wormhole in space in
                    an attempt to ensure humanity’s survival.
                  </p>
                  <div className="details-meta">
                    <span>⭐ 9.2 / 10</span>
                    <span>Adventure · Drama · Sci-Fi</span>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="popular-movies">
        <div className="popular-movies-navbar">
          <h4>Popular Movies</h4>
          <p>View All</p>
        </div>
        <div className="popular-movies-main">
          {filteredPopularMovies.map((movie) => (
            <div className="popular-movie-card" key={movie.id}>
              <div className="popular-movie">
                <img
                  className="popular-movie-img"
                  src={movie.image}
                  alt={movie.title}
                />
                <div className="popular-movie-detail">
                  <p className="popular-movie-name">{movie.title}</p>
                  <div className="popular-movie-rate">
                    <img src={star} alt="" />
                    <p>{movie.rating}</p>
                  </div>
                  <p className="year-of-production">{movie.year}</p>
                </div>
                <button
                  className="favourite-btn"
                  onClick={() => toggleFavourites(movie.id)}
                >
                  {favourite.includes(movie.id) ? "❤️" : "🤍"}
                </button>
              </div>
            </div>
          ))}
          {filteredPopularMovies.length === 0 && (
            <p className="search-empty">No movies found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
