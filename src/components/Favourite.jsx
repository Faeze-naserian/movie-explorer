import React from "react";

function Favourite({ movies, favourite, searchQuery }) {
  const favouriteMovies = movies.filter(
    (movie) =>
      favourite.includes(movie.id) &&
      movie.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <div className="favorites-page">
      <h2 className="favorites-title">My Favorites</h2>

      <div className="favorites-list">
        {favouriteMovies.map((movie) => (
          <div key={movie.id} className="favourite-card">
            <img src={movie.image} alt={movie.title} />

            <h3>{movie.title}</h3>

            <p>⭐️ {movie.rating}</p>

            <p>{movie.year}</p>
          </div>
        ))}

        {favouriteMovies.length === 0 && (
          <p className="search-empty">No favourite movies found.</p>
        )}
      </div>
    </div>
  );
}

export default Favourite;
