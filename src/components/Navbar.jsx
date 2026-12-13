import React from "react";
import film from "../assets/images/film4.svg";
import user from "../assets/images/user.svg";
import search from "../assets/images/search.svg";
function Navbar({ activePage, setActivePage, searchQuery, setSearchQuery }) {
  return (
    <div className="navbar">
      <div className="navbar-icon">
        <img className="navbar-logo" src={film} />
        <h3>movie explorer</h3>
      </div>
      <div className="navbar-text">
        <p
          className={activePage === "home" ? "active" : ""}
          onClick={() => setActivePage("home")}
        >
          home
        </p>
        <p
          className={activePage === "movies" ? "active" : ""}
          onClick={() => setActivePage("movies")}
        >
          movies
        </p>

        <p
          className={activePage === "favourite" ? "active" : ""}
          onClick={() => setActivePage("favourite")}
        >
          favourite
        </p>
      </div>
      <div className="navbar-search">
        <img className="user-img" src={user} />
        <div className="search-box">
          <img className="search-icon" src={search} alt="" />
          <input
            type="search"
            placeholder="Search movies..."
            aria-label="Search movies"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
