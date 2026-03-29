import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import EpisodeDetails from './EpisodeDetails';
import Recommendations from './Recommendations';
export default function Show() {
  const { id } = useParams();
  const location = useLocation();
  const [mov, setmov] = useState({});
  const [loading, setload] = useState(true);
  const [selectedSeason, setSelectedSeason] = useState(1);

  const isSeries = location.pathname.includes('series');
  const type = isSeries ? 'tv' : 'movie';

  const addToWishlist = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return alert("Please Login First!");

    const users = JSON.parse(localStorage.getItem('users'));
    const userIdx = users.findIndex(u => u.email === currentUser.email);

    if (users[userIdx].wishlist.find(item => item.id === mov.id)) {
      return alert("Already in Wishlist!");
    }

    const movieData = { 
      id: mov.id, 
      title: mov.title || mov.name, 
      poster: mov.poster_path,
      type: isSeries ? 'series' : 'movie',
      watched: false
    };

    users[userIdx].wishlist.push(movieData);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(users[userIdx]));
    alert("Added to Wishlist! ❤️");
  };

  useEffect(() => {
    const fetchData = async () => {
      setload(true);
      try {
        const url = `https://api.themoviedb.org/3/${type}/${id}?language=en-US`;
        const response = await axios.get(url, {
          headers: {
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
            'Accept': 'application/json'
          }
        });
        setmov(response.data);
      } catch (error) { console.error(error); }
      finally { setload(false); }
    };
    fetchData();
    window.scrollTo(0, 0); // Reset scroll to top
  }, [id, type]);

  if (loading) return  <div className=" d-flex justify-content-center my-5"><div className="loader"></div></div>;

  return (
    <div className="movie-detail-page">
      {/* FIX: Corrected Backdrop URL with original size */}
      <div 
        className="backdrop" 
        style={{ 
          backgroundImage: mov.backdrop_path ? `url(https://image.tmdb.org/t/p/w500${mov.backdrop_path})` : 'none' 
        }}
      ></div>

      <div className="detail-wrapper shadow-lg">
        <div className="poster-container">
          <img 
            className="detail-poster" 
            src={`https://image.tmdb.org/t/p/w500${mov.poster_path}`} 
            alt={mov.title || mov.name} 
          />
        </div>

        <div className="info-container">
          <h1 className="movie-title fw-bold">
            {mov.title || mov.name} 
            <span className="release-year ms-2">
              ({ (mov.release_date || mov.first_air_date || "").split('-')[0] })
            </span>
          </h1>
          
          <div className="stats mb-3">
            <span className="rating badge bg-warning text-dark me-2">⭐ {mov.vote_average?.toFixed(1)}</span>
            <span className="runtime text-secondary border-end pe-2 me-2">
              {isSeries ? `${mov.episode_run_time?.[0] || 'N/A'} min/ep` : `${mov.runtime} min`}
            </span>
            <span className="status text-uppercase small fw-bold text-info">{mov.status}</span>
          </div>

          <div className="genre-labels mb-4">
            {mov.genres?.map(g => (
              <span key={g.id} className="genre-tag shadow-sm">{g.name}</span>
            ))}
          </div>

          {mov.tagline && <p className="tagline fst-italic text-secondary">"{mov.tagline}"</p>}
          
          <div className="overview mb-4">
            <h3 className="fw-bold h5 text-primary border-start border-4 border-primary ps-2 mb-3">Overview</h3>
            <p className="text-light opacity-75">{mov.overview}</p>
          </div>

          <div className="d-flex gap-3 mb-5">
            <button className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm d-flex align-items-center gap-2" onClick={addToWishlist}>
              <i className="bi bi-heart-fill"></i> Add to Library
            </button>
          </div>

          <div className="additional-info row g-3 py-3 border-top border-secondary border-opacity-25">
            <div className="col-6 col-md-4">
              <span className="text-secondary small d-block">Language</span>
              <strong>{mov.original_language?.toUpperCase()}</strong>
            </div>
            {isSeries ? (
              <>
                <div className="col-6 col-md-4"><span className="text-secondary small d-block">Seasons</span><strong>{mov.number_of_seasons}</strong></div>
                <div className="col-6 col-md-4"><span className="text-secondary small d-block">Episodes</span><strong>{mov.number_of_episodes}</strong></div>
              </>
            ) : (
              <>
                <div className="col-6 col-md-4"><span className="text-secondary small d-block">Budget</span><strong>${mov.budget?.toLocaleString()}</strong></div>
                <div className="col-6 col-md-4"><span className="text-secondary small d-block">Revenue</span><strong>${mov.revenue?.toLocaleString()}</strong></div>
              </>
            )}
          </div>

          {isSeries && (
            <div className="series-episodes-container mt-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="h4 m-0 fw-bold border-start border-4 border-primary ps-2">Episodes</h3>
                <div className="d-flex align-items-center gap-2">
                  <span className="small text-secondary">Season</span>
                  <select 
                    className="form-select form-select-sm bg-dark text-white border-secondary"
                    value={selectedSeason} 
                    onChange={(e) => setSelectedSeason(e.target.value)}
                  >
                    {[...Array(mov.number_of_seasons)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1}</option>
                    ))}
                  </select>
                </div>
              </div>
              <EpisodeDetails seriesId={id} seasonNumber={selectedSeason} limit={4} showViewAll={true}/>
            </div>
          )}
        </div>
      </div>
        <Recommendations id={id} type={type} />
    </div>
  );
}




// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { useParams, useLocation } from 'react-router-dom';
// import EpisodeDetails from './EpisodeDetails';

// export default function Show() {
//   const { id } = useParams();
//   const location = useLocation();
//   const [mov, setmov] = useState({});
//   const [loading, setload] = useState(true);
//   const [selectedSeason, setSelectedSeason] = useState(1);

//   // wish list--------------------------------------------
//   const addToWishlist = () => {
//   const currentUser = JSON.parse(localStorage.getItem('currentUser'));
//   if (!currentUser) return alert("Please Login First!");

//   const users = JSON.parse(localStorage.getItem('users'));
//   const userIdx = users.findIndex(u => u.email === currentUser.email);

//   // Check if already in wishlist
//   if (users[userIdx].wishlist.find(item => item.id === mov.id)) {
//     return alert("Already in Wishlist!");
//   }

//   // Add movie data (id, title, poster)
//   const movieData = { 
//     id: mov.id, 
//     title: mov.title || mov.name, 
//     poster: mov.poster_path,
//     type: location.pathname.includes('series') ? 'series' : 'movie'
//   };

//   users[userIdx].wishlist.push(movieData);
  
//   // Update both keys in LocalStorage
//   localStorage.setItem('users', JSON.stringify(users));
//   localStorage.setItem('currentUser', JSON.stringify(users[userIdx]));
//   alert("Added to Wishlist!");
// };



//   // 1. Correctly detect if we are looking at a movie or a TV show
//   const isSeries = location.pathname.includes('series');
//   const type = isSeries ? 'tv' : 'movie';

//   useEffect(() => {
//     const fetchData = async () => {
//       setload(true);
//       try {
//         // FIX: Added /3/ and used ${type} inside backticks for proper variable injection
//         const url = `https://api.themoviedb.org/3/${type}/${id}?language=en-IN`;
        
//         const response = await axios.get(url, {
//           headers: {
//             'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//             'Accept': 'application/json'
//           }
//         });
//         setmov(response.data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setload(false);
//       }
//     };

//     fetchData();
//   }, [id, type]);

//   if (loading) {
//     return (
//       <div style={{ width: "100%", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0, 0, 0, 0.24)" }}>
//         <div className='loader'></div>
//       </div>
//     );
//   }

//   return (
//     <div className="movie-detail-page">
//       {/* Background Backdrop */}
//       <div 
//         className="backdrop" 
//         style={{ 
//           backgroundImage: mov.backdrop_path ? `url(https://image.tmdb.org{mov.backdrop_path})` : 'none' 
//         }}
//       ></div>

//       <div className="detail-wrapper">
//         <div className="poster-container">
//           <img 
//             className="detail-poster" 
//             src={`https://image.tmdb.org/t/p/w500${mov.poster_path}`} 
//             alt={mov.title || mov.name} 
//           />
//         </div>

//         <div className="info-container">
//           {/* Movies use 'title' & 'release_date'; TV uses 'name' & 'first_air_date' */}
//           <h1 className="movie-title">
//             {mov.title || mov.name} 
//             <span className="release-year">
//               { (mov.release_date || mov.first_air_date) ? ` (${(mov.release_date || mov.first_air_date).split('-')[0]})` : '' }
//             </span>
//           </h1>
          
//           <div className="stats">
//             <span className="rating">⭐ {mov.vote_average?.toFixed(1)}</span>
//             <span className="runtime">
//               {isSeries 
//                 ? `${mov.episode_run_time?.[0] || 'N/A'} min/ep` 
//                 : `${mov.runtime || 'N/A'} min`}
//             </span>
//             <span className="status">{mov.status}</span>
//           </div>

//           <div className="genre-labels">
//             {mov.genres?.map(g => (
//               <span key={g.id} className="genre-tag">{g.name}</span>
//             ))}
//           </div>

//           {mov.tagline && <h3 className="tagline">"{mov.tagline}"</h3>}
          
//           <div className="overview">
//             <h3>Overview</h3>
//             <p>{mov.overview}</p>
//           </div>

//             <button className="btn btn-danger mt-3 mb-3 d-flex align-items-center gap-2" onClick={addToWishlist}>
//               <i className="bi bi-heart-fill"></i> Add to Wishlist
//             </button>


//           <div className="additional-info">
//             <p><strong>Original Language:</strong> {mov.original_language?.toUpperCase()}</p>
//             {isSeries ? (
//               <>
//                 <p><strong>Seasons:</strong> {mov.number_of_seasons}</p>
//                 <p><strong>Total Episodes:</strong> {mov.number_of_episodes}</p>
//                 <p><strong>Type:</strong> {mov.type}</p>
//               </>
//             ) : (
//               <>
//                 <p><strong>Budget:</strong> ${mov.budget?.toLocaleString()}</p>
//                 <p><strong>Revenue:</strong> ${mov.revenue?.toLocaleString()}</p>
//               </>
//             )}
//           </div>

// {isSeries && (
//   <div className="series-episodes-container" style={{ marginTop: '40px' }}>
//     <hr style={{ borderColor: '#333' }} />
    
//     {/* Season Selector */}
//     <div style={{ marginBottom: '20px' }}>
//       <label>Select Season: </label>
//       <select 
//         value={selectedSeason} 
//         onChange={(e) => setSelectedSeason(e.target.value)}
//         style={{ padding: '5px', borderRadius: '4px', background: '#222', color: '#fff' }}
//       >
//         {[...Array(mov.number_of_seasons)].map((_, i) => (
//           <option key={i + 1} value={i + 1}>Season {i + 1}</option>
//         ))}
//       </select>
//     </div>

//     {/* The New Component */}
//     <EpisodeDetails seriesId={id} seasonNumber={selectedSeason} />
//   </div>
// )}

//         </div>
//       </div>
//     </div>
//   );
// }






// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// export default function Show() {
//   const { id } = useParams();
// let [mov,setmov]=useState({});
// let [loding,setload]=useState(true)

// useEffect(()=>{
// axios.get(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, {
//   headers: {
//     'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//     'Accept': 'application/json'
//   }
// })
// .then(response => {
//   console.log(response.data)
//   setmov(response.data)
//   setload(false)

// })
// // .then(res=>{
// //   console.log(res.data);
// // })

// .catch(error => console.error(error));
// },[id])

// if(loding){
//   return(
//     <div style={{"width":"100%","height":"100vh","display":"flex","justifyContent":"center","justifyItems":"center","backgroundColor":"rgba(0, 0, 0, 0.24)"}} >
//     <div className='loader' style={{"alignSelf":"center"}}></div>
//     </div>
    
//   )
// }

//  return (
//     <div className="movie-detail-page">
//       {/* Background Backdrop */}
//       <div 
//         className="backdrop" 
//         style={{ backgroundImage: `https://image.tmdb.org/t/p/w400${mov.poster_path}` }}
//       ></div>

//       <div className="detail-wrapper">
//         <div className="poster-container">
//           <img 
//             className="detail-poster" 
//             src={`https://image.tmdb.org/t/p/w300${mov.poster_path}`} 
//             alt={mov.title} 
//           />
//         </div>

//         <div className="info-container">
//           <h1 className="movie-title">{mov.title} <span className="release-year">({mov.release_date?.split('-')[0]})</span></h1>
          
//           <div className="stats">
//             <span className="rating">⭐ {mov.vote_average?.toFixed(1)}</span>
//             <span className="runtime">{mov.runtime} min</span>
//             <span className="status">{mov.status}</span>
//           </div>

//           <div className="genre-labels">
//             {mov.genres?.map(g => (
//               <span key={g.id} className="genre-tag">{g.name}</span>
//             ))}
//           </div>

//           <h3 className="tagline">{mov.tagline}</h3>
          
//           <div className="overview">
//             <h3>Overview</h3>
//             <p>{mov.overview}</p>
//           </div>

//           <div className="additional-info">
//             <p><strong>Original Language:</strong> {mov.original_language?.toUpperCase()}</p>
//             <p><strong>Budget:</strong> ${mov.budget?.toLocaleString()}</p>
//             <p><strong>Revenue:</strong> ${mov.revenue?.toLocaleString()}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );






// // else{

// //   return (
// //     <div>
// //       {/* <h1>show</h1> */}
// //       <div style={{"display":"flex","gap":"20px"}}>
// //       <img src={`https://image.tmdb.org/t/p/w300${mov.poster_path}`} ></img>
// //       <h1>{mov.title}</h1>
// //       </div>

// //     </div>
// //   )
// // }
// }
