import React from "react";
import interstllar from "./assets/images/interstllar.jpg";
import star from "./assets/images/star.svg";
import Navbar from "./components/Navbar";
import batman from "./assets/images/batman.jpg";
import forrest_gump from "./assets/images/gump.jpg";
import inception from "./assets/images/inception.jpg";
import fight_club from "./assets/images/fight.jpg";
import { useState, useEffect } from "react";
import Favourite from "./components/Favourite";
import Movies from "./components/Movies";
import Home from "./components/Home";
const popularmovies = [
  {
    id: 1,
    title: "The Dark Knight",
    image: batman,
    rating: 9.2,
    year: 2010,
  },
  {
    id: 2,
    title: "Inception",
    image: inception,
    rating: 8.8,
    year: 2010,
  },
  {
    id: 3,
    title: "Fight Club",
    image: fight_club,
    rating: 8.8,
    year: 1999,
  },
  {
    id: 4,
    title: "Forrest Gump",
    image: forrest_gump,
    rating: 8.8,
    year: 1994,
  },
];
function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch("https://ghibliapi.dev/films");

        if (!response.ok) {
          throw new Error("Something went wrong!");
        }

        const data = await response.json();

        setMovies(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);
  const [activePage, setActivePage] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [favourite, setFavourite] = useState(() => {
    const savedFavourites = localStorage.getItem("favouriteMovies");
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });
  useEffect(() => {
    localStorage.setItem("favouriteMovies", JSON.stringify(favourite));
  }, [favourite]);

  return (
    <div className="container">
      <Navbar activePage={activePage} setActivePage={setActivePage} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      {activePage === "home" && (
        <div className="movies">
          <Home
            star={star}
            interstllar={interstllar}
            popularmovies={popularmovies}
            movies={movies}
            favourite={favourite}
            setFavourite={setFavourite}
            searchQuery={searchQuery}
          />
        </div>
      )}

      {activePage === "favourite" && (
        <>
          <Favourite movies={popularmovies} favourite={favourite} searchQuery={searchQuery} />
        </>
      )}
      {activePage === "movies" && (
        <>{loading ? <h2>loading movies...</h2> : <Movies movies={movies} searchQuery={searchQuery} />}</>
      )}
    </div>
  );
}

export default App;
