import React, { useState } from "react";
import { useParams } from "react-router-dom";
import EpisodeDetails from "./EpisodeDetails";

export default function AllEpisodes() {
  const { id } = useParams();
  const [season, setSeason] = useState(1);

  return (
    <div className="container py-5 text-white">
      <h2 className="fw-bold mb-4 border-start border-4 border-primary ps-2">
        All Episodes
      </h2>

      <div className="mb-4 d-flex align-items-center gap-3">
        <span>Season:</span>
        <select
          className="form-select bg-dark text-white border-secondary w-auto"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
        >
          {[...Array(20)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              Season {i + 1}
            </option>
          ))}
        </select>
      </div>

      <EpisodeDetails seriesId={id} seasonNumber={season} />
    </div>
  );
}