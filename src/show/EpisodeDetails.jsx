import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";

export default function EpisodeDetails({ seriesId, seasonNumber = 1, limit = null,showViewAll = false
 }) {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEpisodes = async () => {
      setLoading(true);
      try {
        // Correct TMDB Season Details URL
        const url = `https://api.themoviedb.org/3/tv/${seriesId}/season/${seasonNumber}?language=en-US`;
        
        const response = await axios.get(url, {
          headers: {
            // FIX: Ensure only ONE 'Bearer' and no extra spaces
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
            'Accept': 'application/json'
          }
        });
        
        // TMDB returns episodes inside an 'episodes' array
        setEpisodes(response.data.episodes || []);
      } catch (error) {
        console.error("Error fetching episodes:", error);
      } finally {
        setLoading(false);
      }
    };

    if (seriesId) fetchEpisodes();

    
  }, [seriesId, seasonNumber]); // Re-runs when season changes


  const displayedEpisodes = limit 
  ? episodes.slice(0, limit) 
  : episodes;
  
  if (loading) return (
    <div className="text-center my-5">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  if (episodes.length === 0) return <p className="text-center text-white">No episodes found for this season.</p>;

  return (
    <div className="container mt-4 pb-5">
      <h3 className="text-white mb-4 border-bottom pb-2">Season {seasonNumber} Episodes</h3>
      <div className="row g-4">
        {displayedEpisodes.map((ep) => (
          <div key={ep.id} className="col-12">
            <div className="card bg-dark text-white border-secondary shadow-sm overflow-hidden">
              <div className="row g-0">
                <div className="col-md-3">
                  <img 
                    // FIX: Full URL with size /t/p/w500/
                    src={ep.still_path ? `https://image.tmdb.org/t/p/w500/${ep.still_path}` : 'https://via.placeholder.com'} 
                    className="img-fluid h-100 object-fit-cover" 
                    alt={ep.name} 
                  />
                </div>
                <div className="col-md-9">
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <h5 className="card-title text-primary fw-bold">
                        {ep.episode_number}. {ep.name}
                      </h5>
                      <span className="badge bg-warning text-dark">⭐ {ep.vote_average?.toFixed(1)}</span>
                    </div>
                    <p className="card-text text-secondary small mb-2">{ep.air_date}</p>
                    <p className="card-text" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                      {ep.overview || "No description available for this episode."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showViewAll && episodes.length > limit && (
  <div className="text-center mt-4">
    <Link 
      to={`/all-episodes/${seriesId}`} 
      className="btn btn-outline-primary rounded-pill px-4"
    >
      View All Episodes
    </Link>
  </div>
)}
    </div>
  );
}
