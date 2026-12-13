import React, { useState } from "react";

function Movies({ movies, searchQuery }) {
  const [activeMovie, setActiveMovie] = useState(null);
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  return (
    <div className="movies-page">
      <h2 className="movies-title">Studio Ghibli Movies</h2>

      <div className="movies-list">
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            className={`movie-card ${activeMovie === movie.id ? "active" : ""}`}
            onMouseEnter={() => setActiveMovie(movie.id)}
            onMouseLeave={() => setActiveMovie(null)}
          >
            <div className="movie-card-content">
              <h3>{movie.title}</h3>
              <div className="movie-info">
                <span>🎬 {movie.director}</span>
                <span>📅 {movie.release_date}</span>
                <span>⏱️ {movie.running_time} min</span>
              </div>
            </div>{" "}
            <div className="movie-details-overlay">
              <h3>{movie.title}</h3>
              <p>{movie.description}</p>
            </div>
          </div>
        ))}
        {filteredMovies.length === 0 && (
          <p className="search-empty">No movies found.</p>
        )}
      </div>
    </div>
  );
}

export default Movies;
