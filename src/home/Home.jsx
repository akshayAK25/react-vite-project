import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Popular from './scrools_home/Popular';
import Trending from './scrools_home/Trending';

export default function Home() {
  const [heroMovies, setHeroMovies] = useState([]);

  useEffect(() => {
    axios.get(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=1`, {
      headers: { 'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc' }
    }).then(res => setHeroMovies(res.data.results.slice(0, 5)));
  }, []);

  return (
    <div className="home-page">
      {/* Hero Carousel */}
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
        <div className="carousel-inner">
          {heroMovies.map((movie, index) => (
            <div key={movie.id} className={`carousel-item ${index === 0 ? 'active' : ''}`} style={{height: '500px'}}>
               <div className="hero-overlay"></div>
               <img 
                 src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} 
                 className="d-block w-100 hero-img" 
                 alt={movie.title} 
               />
               <div className="carousel-caption d-none d-md-block text-start pb-5">
                  <h1 className="display-4 fw-bold">{movie.title}</h1>
                  <p className="w-50">{movie.overview.substring(0, 120)}...</p>
               </div>
            </div>
          ))}
        </div>
        
      </div>

      {/* Scrollers */}
      <div className="content-rows" style={{marginTop: '-50px', position: 'relative', zIndex: '5'}}>
        <Popular />
        <Trending />
      </div>
    </div>
  );
}




// import React from 'react'
// import Trending from './scrools_home/Trending'
// import Popular from './scrools_home/Popular'
// export default function Home() {
//   return (
//     <div>
//       <h1>home page</h1>
//       {/* carosal */}
//       <div id="carouselExample" className="carousel slide" style={{"height":"500px"}}>
//   <div className="carousel-inner">
//     <div className="carousel-item active">
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYGFThOoXhSRsWEW-NbwqUY4yhlQ2UkHUzYw&s" className="d-block w-100" alt="..." style={{"height":"500px"}}></img>
//     </div>
//     <div className="carousel-item">
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYGFThOoXhSRsWEW-NbwqUY4yhlQ2UkHUzYw&s" className="d-block w-100" alt="..." style={{"height":"500px"}}></img>
//     </div>
//     <div className="carousel-item">
//       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYGFThOoXhSRsWEW-NbwqUY4yhlQ2UkHUzYw&s" className="d-block w-100" alt="..." style={{"height":"500px"}}></img>
//     </div>
//   </div>
//   <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
//     <span className="carousel-control-prev-icon" aria-hidden="true"></span>
//     <span className="visually-hidden">Previous</span>
//   </button>
//   <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
//     <span className="carousel-control-next-icon" aria-hidden="true"></span>
//     <span className="visually-hidden">Next</span>
//   </button>
//       </div>
//       {/* -------------------------------- */}
//       <Popular/>
//       <Trending/>
//     </div>
//   )
// }
