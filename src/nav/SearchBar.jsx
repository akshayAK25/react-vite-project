import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    // Debounce to avoid too many API calls
    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/search/multi?query=${query}&language=en-US&page=1`,
          {
            headers: {
              Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc",
              Accept: "application/json",
            },
          }
        );

        setResults(res.data.results.slice(0, 6));
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
      }
    }, 400);

  }, [query]);

  return (
    <div className="position-relative search-wrapper">
      <input
        type="text"
        className="form-control bg-dark text-white border-secondary rounded-pill px-4"
        placeholder="Search movies, series..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query && setShowDropdown(true)}
      />


  {/* CLEAR BUTTON */}
  {query && (
    <button
      type="button"
      className="search-clear-btn"
      onClick={() => {
        setQuery("");
        setResults([]);
        setShowDropdown(false);
      }}
    >
      ✕
    </button>
  )}





      {showDropdown && results.length > 0 && (
        <div className="search-dropdown shadow-lg">
          {results.length === 0 ? (
            <div className="text-secondary p-3 small">
              No results found
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                to={
                  item.media_type === "movie"
                    ? `/show/${item.id}`
                    : `/show_series/${item.id}`
                }
                className="search-item"
                onClick={() => {
                  setQuery("");
                  setShowDropdown(false);
                }}
              >
                <img
                  src={
                    item.poster_path
                      ? `https://image.tmdb.org/t/p/w92${item.poster_path}`
                      : "https://via.placeholder.com/50x75"
                  }
                  alt=""
                />
                <div>
                  <div className="fw-semibold">
                    {item.title || item.name}
                  </div>
                  <small className="text-secondary">
                    {item.media_type.toUpperCase()}
                  </small>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}