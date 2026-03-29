import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Recommendations({ id, type }) {
  const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const url = `https://api.themoviedb.org/3/${type}/${id}/recommendations?language=en-US&page=1`;

      const response = await axios.get(url, {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc",
          Accept: "application/json",
        },
      });

      setData(response.data.results || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchRecommendations();
}, [id, type]);
 return (
  <div className="container mt-5 pb-5">

    <h3 className="fw-bold text-white border-start border-4 border-primary ps-2 mb-4">
      Recommendations
    </h3>

    {loading ? (
      <div className="text-center py-4">
        <div className="spinner-border text-primary"></div>
      </div>
    ) : data.length === 0 ? (
      <div className="no-recommendation-box">
        <p className="mb-2 fw-semibold">No recommendations available</p>
        <small className="text-secondary">
          This title doesn’t have enough data yet.
        </small>
      </div>
    ) : (
      <div className="row g-4">
        {data.slice(0, 8).map((item) => (
          <div key={item.id} className="col-6 col-md-3">
            <Link
              to={
                type === "movie"
                  ? `/show/${item.id}`
                  : `/show_series/${item.id}`
              }
              className="text-decoration-none"
            >
              <div className="card bg-dark text-white border-secondary shadow-sm h-100">
                <img
                  src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                  className="card-img-top"
                  alt={item.title || item.name}
                />
                <div className="card-body p-2">
                  <h6 className="card-title small fw-bold text-truncate">
                    {item.title || item.name}
                  </h6>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    )}
  </div>
);
}