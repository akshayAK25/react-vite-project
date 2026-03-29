
  import React, { useEffect, useState } from "react";
  import { useParams, Link } from "react-router-dom";
  import axios from "axios";
import Img_card from "../card/Img_card";
    import Filter_ from "./Filter_";

  export default function Fetch_dis() {
  const { type } = useParams();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [genres, setGenres] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [contentType, setContentType] = useState("movie");

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  // -----------------------------
  // RESET WHEN TYPE CHANGES

  // -----------------------------
  useEffect(() => {
    setMovies([]);
    setPage(1);
    setGenres([]);
  }, [type]);

  // to reseet 
  const handleReset = () => {
  setGenres([]);
  setPage(1);
  setMovies([]);
};


// fetch 1-----------------------------------------



  // FETCH DATA
  // -----------------------------
  useEffect(() => {
    if (!type) return;

    setLoading(true);

    const movieMap = {
      popmovie: "popular",
      topmovies: "top_rated",
      nowplaying: "now_playing",
      upcmgmovies: "upcoming",
    };

    const tvMap = {
      AiringToday: "airing_today",
      OnTheAir: "on_the_air",
      Popular_s: "popular",
      TopRated_s: "top_rated",
    };

    let url = "";

    if (movieMap[type]) {
      setContentType("movie");
      url = `https://api.themoviedb.org/3/movie/${movieMap[type]}?language=en-US&page=${page}`;
    } else if (tvMap[type]) {
      setContentType("series");
      url = `https://api.themoviedb.org/3/tv/${tvMap[type]}?language=en-US&page=${page}`;
    }

    axios
      .get(url, {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc",
          Accept: "application/json",
        },
      })
      .then(response => {
        const results = response.data.results;

        // GENRE FILTER
        const filteredResults =
          genres.length > 0
            ? results.filter(item =>
                genres.every(id =>
                  item.genre_ids.includes(Number(id))
                )
              )
            : results;

        setMovies(prevMovies => {
          const existingIds = new Set(prevMovies.map(m => m.id));
          const uniqueNewMovies = filteredResults.filter(
            m => !existingIds.has(m.id)
          );

          return page === 1
            ? filteredResults
            : [...prevMovies, ...uniqueNewMovies];
        });

        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, [page, type, JSON.stringify(genres)]);



  // 2 fetch ---------------------------------
//   useEffect(() => {
//   if (!type) return;

//   const fetchData = async () => {
//     setLoading(true);

//     try {
//       let sortBy = "popularity.desc";
//       let mediaType = "movie";

//       const movieSortMap = {
//         popmovie: "popularity.desc",
//         topmovies: "vote_average.desc",
//         nowplaying: "release_date.desc",
//         upcmgmovies: "release_date.desc",
//       };

//       const tvSortMap = {
//         Popular_s: "popularity.desc",
//         TopRated_s: "vote_average.desc",
//         AiringToday: "first_air_date.desc",
//         OnTheAir: "first_air_date.desc",
//       };

//       if (movieSortMap[type]) {
//         mediaType = "movie";
//         sortBy = movieSortMap[type];
//       } else if (tvSortMap[type]) {
//         mediaType = "tv";
//         sortBy = tvSortMap[type];
//       }

//       // 🔹 Build genre query
//       const genreQuery =
//         genres.length > 0 ? `&with_genres=${genres.join(",")}` : "";

//       const voteFilter =
//         sortBy === "vote_average.desc" ? "&vote_count.gte=1000" : "";

//       const url = `https://api.themoviedb.org/3/discover/${mediaType}?language=en-US&page=${page}&sort_by=${sortBy}${genreQuery}${voteFilter}`;

//       const response = await axios.get(url, {
//         headers: {
//           Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc",
//           Accept: "application/json",
//         },
//       });

//       const results = response.data.results;

//       setMovies(prev => {
//         const existingIds = new Set(prev.map(m => m.id));
//         const unique = results.filter(m => !existingIds.has(m.id));

//         return page === 1 ? unique : [...prev, ...unique];
//       });

//       setLoading(false);
//     } catch (error) {
//       console.error("Fetch error:", error);
//       setLoading(false);
//     }
//   };

//   fetchData();
// }, [page, type, JSON.stringify(genres)]);
// --------------------------------



  return (
    <>
      {/* SIDEBAR TOGGLE BUTTON */}
      <button
        className="minbtn"
        style={{ left: sidebarOpen ? "260px" : "20px" }}
        onClick={toggleSidebar}
      >
        <span>{sidebarOpen ? "✕" : "☰"}</span>
      </button>

      <div
        className={
          sidebarOpen
            ? "main-wrapper"
            : "main-wrapper sidebar-hidden"
        }
      >
        {/* FILTER SIDEBAR */}
        {sidebarOpen && (
  <Filter_
  setgeners={setGenres}
  geners={genres}
  type={contentType}
  setPage={setPage}       
  setMovies={setMovies}    
/>
        )}

        {/* CONTENT WRAPPER */}
        <div className="diswraper">

          {/* FIRST PAGE LOADING */}
          {loading && page === 1 && (
            <div className="loader-container">
              <div className="loader"></div>
            </div>
          )}

          {/* MOVIE CARDS */}
          <div className="crdswrapper">
            {movies.map(item => (
              <Link
                key={item.id}
                to={
                  contentType === "movie"
                    ? `/show/${item.id}`
                    : `/show_series/${item.id}`
                }
                className="movie-card-link"
              >
                <Img_card
                  imglnk={`https://image.tmdb.org/t/p/w185${item.poster_path}`}
                  title={item.title || item.name}
                  date={item.release_date || item.first_air_date}
                />
              </Link>
            ))}
          </div>

          {/* LOAD MORE BUTTON */}
          {!loading && movies.length > 0 && (
            <div className="nextbtn-container">
              <button
                className="nextbtn"
                onClick={() => setPage(prev => prev + 1)}
              >
                Explore More
              </button>
            </div>
          )}

          {/* NEXT PAGE LOADER */}
          {loading && page > 1 && (
            <div className="text-center my-4">
              <div className="loader"></div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}






  // FETCH DATA
  // -----------------------------
  // useEffect(() => {
  //   if (!type) return;

  //   setLoading(true);

  //   const movieMap = {
  //     popmovie: "popular",
  //     topmovies: "top_rated",
  //     nowplaying: "now_playing",
  //     upcmgmovies: "upcoming",
  //   };

  //   const tvMap = {
  //     AiringToday: "airing_today",
  //     OnTheAir: "on_the_air",
  //     Popular_s: "popular",
  //     TopRated_s: "top_rated",
  //   };

  //   let url = "";

  //   if (movieMap[type]) {
  //     setContentType("movie");
  //     url = `https://api.themoviedb.org/3/movie/${movieMap[type]}?language=en-US&page=${page}`;
  //   } else if (tvMap[type]) {
  //     setContentType("series");
  //     url = `https://api.themoviedb.org/3/tv/${tvMap[type]}?language=en-US&page=${page}`;
  //   }

  //   axios
  //     .get(url, {
  //       headers: {
  //         Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc",
  //         Accept: "application/json",
  //       },
  //     })
  //     .then(response => {
  //       const results = response.data.results;

  //       // GENRE FILTER
  //       const filteredResults =
  //         genres.length > 0
  //           ? results.filter(item =>
  //               genres.every(id =>
  //                 item.genre_ids.includes(Number(id))
  //               )
  //             )
  //           : results;

  //       setMovies(prevMovies => {
  //         const existingIds = new Set(prevMovies.map(m => m.id));
  //         const uniqueNewMovies = filteredResults.filter(
  //           m => !existingIds.has(m.id)
  //         );

  //         return page === 1
  //           ? filteredResults
  //           : [...prevMovies, ...uniqueNewMovies];
  //       });

  //       setLoading(false);
  //     })
  //     .catch(error => {
  //       console.error(error);
  //       setLoading(false);
  //     });
  // }, [page, type, JSON.stringify(genres)]);






  // ----------------------------------------------------------------------------------------------


// import React, { useEffect, useState } from 'react'
// import { useParams, Link } from 'react-router-dom'   
// import axios from 'axios'                           
// import Img_card from '../card/Img_card'
// import Filter_ from './Filter_'

// export default function Fetch_dis() {
//   let { type } = useParams()
//   const [movies, setMovies] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [page, setPage] = useState(1)
//   const [gener, setgeners] = useState([])
//   const [min, setmin] = useState(true)
//   const [toggle, setttoggle] = useState("movie")

//   const funmin = () => setmin(!min);

//   // 1. Reset logic: Reset everything when category (type) changes
//   useEffect(() => {
//     setMovies([]);
//     setPage(1);
//     setgeners([]); 
//   }, [type]);

//   // 2. Data Fetching logic
//   useEffect(() => {
//     if (!type) return;
//     setLoading(true);

//     let url = "";
//     if (["popmovie", "topmovies", "nowplaying", "upcmgmovies"].includes(type)) {
//       setttoggle("movie");
//       const map = { popmovie: "popular", topmovies: "top_rated", nowplaying: "now_playing", upcmgmovies: "upcoming" };
//       url = `https://api.themoviedb.org/3/movie/${map[type]}?language=en-US&page=${page}`;
//     } else {
//       setttoggle("series");
//       const map = { AiringToday: "airing_today", OnTheAir: "on_the_air", Popular_s: "popular", TopRated_s: "top_rated" };
//       url = `https://api.themoviedb.org/3/tv/${map[type]}?language=en-US&page=${page}`;
//     }

//     axios.get(url, {
//       headers: {
//         Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//         Accept: 'application/json'
//       }
//     })
//     .then(response => {
//       const data = response.data.results;
//       const filtered = gener.length > 0 
//         ? data.filter(m => gener.every(id => m.genre_ids.includes(Number(id))))
//         : data;

//       setMovies(prev => {
//         const existingIds = new Set(prev.map(m => m.id));
//         const uniqueNewMovies = filtered.filter(m => !existingIds.has(m.id));
//         if (page === 1) return filtered; 
//         return [...prev, ...uniqueNewMovies];
//       });
//       setLoading(false);
//     })
//     .catch(error => { 
//       console.error(error); 
//       setLoading(false); 
//     });
//   }, [page, type, JSON.stringify(gener)]); 

//   return (
//     <>
//       {/* BUTTON MOVED OUTSIDE FOR VISIBILITY */}
//             <button 
//         className='minbtn' 
//         style={{ left: min ? "260px" : "20px" }} // This forces it to move
//         onClick={funmin}
//       >
//         <span>{min ? "✕" : "☰"}</span>
//       </button>


//       <div className={min ? "main-wrapper" : "main-wrapper sidebar-hidden"}>
        
//         {/* Render Filter based on 'min' state */}
//         {min && <Filter_ setgeners={setgeners} geners={gener} type={toggle} />}
        
// {/* diswrapper --------  */}
// <div className='diswraper'>

//   {/* FIRST PAGE LOADING */}
//   {loading && page === 1 && (
//     <div className='loader-container'>
//       <div className='loader'></div>
//     </div>
//   )}

//   {/* MOVIE CARDS */}
//   <div className='crdswrapper'>
//     {movies.map(item => (
//       <Link 
//         key={item.id} 
//         to={toggle === "movie" ? `/show/${item.id}` : `/show_series/${item.id}`}
//         className="movie-card-link"
//       >
//         <Img_card 
//           imglnk={`https://image.tmdb.org/t/p/w185${item.poster_path}`} 
//           title={item.title || item.name} 
//           date={item.release_date || item.first_air_date} 
//         />
//       </Link>
//     ))}
//   </div>

//   {/* LOAD MORE BUTTON OR LOADING */}
//   {!loading && movies.length > 0 && (
//     <div className="nextbtn-container">
//       <button 
//         className='nextbtn' 
//         onClick={() => setPage(prev => prev + 1)}
//       >
//         Explore More
//       </button>
//     </div>
//   )}

//   {/* NEXT PAGE LOADING SPINNER */}
//   {loading && page > 1 && (
//     <div className="text-center my-4">
//       <div className="loader"></div>
//     </div>
//   )}

// </div>
// {/* --------------- */}

//       </div>
//     </>
//   )
// }



// /t/p/w185$


// import React, { useEffect, useState } from 'react'
// import { useParams, Link } from 'react-router-dom'   
// import axios from 'axios'                           
// import Img_card from '../card/Img_card'
// import Filter_ from './Filter_'

// export default function Fetch_dis() {
//   let { type } = useParams()
//   const [movies, setMovies] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [page, setPage] = useState(1)
//   const [gener, setgeners] = useState([])
//   const [min, setmin] = useState(true)
//   const [toggle, setttoggle] = useState("movie")

//   const funmin = () => setmin(!min);

//   useEffect(() => {
//     if (!type) return;
//     setLoading(true);

//     // Inside useEffect in Fetch_dis.js
// let url = "";

// if (["popmovie", "topmovies", "nowplaying", "upcmgmovies"].includes(type)) {
//   setttoggle("movie");
//   const map = { 
//     popmovie: "popular", 
//     topmovies: "top_rated", 
//     nowplaying: "now_playing", 
//     upcmgmovies: "upcoming" 
//   };
//   // FIX: Added /3/movie/
//   url = `https://api.themoviedb.org/3/movie/${map[type]}?language=en-US&page=${page}`;
// } else {
//   setttoggle("series");
//   const map = { 
//     AiringToday: "airing_today", 
//     OnTheAir: "on_the_air", 
//     Popular_s: "popular", 
//     TopRated_s: "top_rated" 
//   };
//   // FIX: Added /3/tv/
//   url = `https://api.themoviedb.org/3/tv/${map[type]}?language=en-US&page=${page}`;
// }


//     axios.get(url, {
//       headers: {
//         Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//         Accept: 'application/json'
//       }
//     })
//    // Inside axios.get().then() in Fetch_dis.jsx
// .then(response => {
//   const data = response.data.results;
  
//   // 1. First filter by Genre IDs
//   const filtered = gener.length > 0 
//     ? data.filter(m => gener.every(id => m.genre_ids.includes(Number(id))))
//     : data;

//   setMovies(prev => {
//     // 2. Prevent duplicate key error (fixes the crash)
//     const existingIds = new Set(prev.map(m => m.id));
//     const uniqueNewMovies = filtered.filter(m => !existingIds.has(m.id));
    
//     // If it's page 1, don't append, just set new results
//     if (page === 1) return filtered; 
//     return [...prev, ...uniqueNewMovies];
//   });
  
//   setLoading(false);
// })

//     .catch(error => { console.error(error); setLoading(false); });
//   }, [page, type, gener]);

//   // Reset when type changes
//   useEffect(() => {
//     setMovies([]);
//     setPage(1);
//     setgeners([]); // Optional: clear filters when switching Movie/TV
//   }, [type]);

//   return (
//     <div className={min ? "sidebar-visible" : "sidebar-hidden"}>
//       {loading && <div className='loader-container'><div className='loader'></div></div>}
      
//       {/* Pass toggle to Filter so it shows the right genres */}
//       {min && <Filter_ setgeners={setgeners} geners={gener} type={toggle} />}
      
//       <div className='minbtn' onClick={funmin}>
//          <span>{min ? "<" : ">"}</span>
//       </div>

//       <div className='diswraper'>
//         <div className='crdswrapper'>
//           {movies.map(item => (
//             <Link key={item.id} to={toggle === "movie" ? `/show/${item.id}` : `/show_series/${item.id}`}>
//               <Img_card 
//                 imglnk={`https://image.tmdb.org/t/p/w185${item.poster_path}`} 
//                 title={item.title || item.name} 
//                 date={item.release_date || item.first_air_date} 
//               />
//             </Link>
//           ))}
//         </div>

//         {!loading && movies.length > 0 && (
//           <button className='nextbtn' onClick={() => setPage(prev => prev + 1)}>
//             Load More
//           </button>
//         )}
//       </div>
//     </div>
//   )
// }



// import React, { useEffect, useState } from 'react'
// import { useParams, Link } from 'react-router-dom'   
// import axios from 'axios'                           
// import Img_card from '../card/Img_card'
// import Filter_ from './Filter_'


// export default function Fetch_dis() {

//   let { type } = useParams()
//   const [movies, setMovies] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [page, setPage] = useState(1)
//   let [gener,setgeners]=useState([])
//   let [min,setmin]=useState(true)
//   let [sfildata,setfildata]=useState()
//   let [passfinal,setpassfinal]=useState()
//   let fltronclk=()=>{
//     setpassfinal(gener)
//   }
//   let funmin=()=>{
//         if(min==true){
//           setmin(false)
//         }
//     else
//         {
//           setmin(true)
//         }
//         console.log(min);
//   }
//   console.log(gener);
  
//   let [toggle,setttoggle]=useState("movie")


//   useEffect(() => {

//     if (!type)
//       return 
    
//       setLoading(true)

//     let url = ""

//     if (type === "popmovie") {
//       url = `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`
//       setttoggle("movie")
//     }
//     else if (type === "topmovies") {
//       url = `https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=${page}`
//             setttoggle("movie")
//     }
//     else if (type === "nowplaying") {
//       url = `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=${page}`
//             setttoggle("movie")
//     }
//     else if (type === "upcmgmovies") {
//       url = `https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=${page}`
//             setttoggle("movie")
//     }

//     // series------------------------------------------------------

//     else if (type === "AiringToday") {
//       url = `https://api.themoviedb.org/3/tv/airing_today?language=en-US&page=${page}`
//             setttoggle("series")
//     }
//     else if (type === "OnTheAir") {
//       url = `https://api.themoviedb.org/3/tv/on_the_air?language=en-US&page=${page}`
//             setttoggle("series")
//     }
//     else if (type === "Popular_s") {
//       url = `https://api.themoviedb.org/3/tv/popular?language=en-US&page=${page}`
//             setttoggle("series")
//     }
//     else if (type === "TopRated_s") {
//       url = `https://api.themoviedb.org/3/tv/top_rated?language=en-US&page=${page}`
//             setttoggle("series")
//     }

//     axios.get(url, {
//       headers: {
//         Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//         Accept: 'application/json'
//       }
//     })
//   .then(response => {
//   const newMovies = response.data.results;
//   const filtered = gener.length > 0 
//     ? newMovies.filter(m => gener.every(id => m.genre_ids.includes(Number(id))))
//     : newMovies;

//   // Use a functional update to ensure we have the latest 'prev'
//   setMovies(prev => [...prev, ...filtered]);
//   setLoading(false);
// })

//     .catch(error => {
//       console.error(error)
//       setLoading(false)
//     })

//   }, [page, type,gener])

// // console.log("final movielist:",movies);


//   //Reset movies when category changes
//   useEffect(() => {
//     setMovies([])
//     setPage(1)
//   }, [type,gener])





// if(toggle=="movie"){
//  return (
//   <div className={min ? "sidebar-visible" : "sidebar-hidden"}>
    
//     {loading && <div className='loader-container'><div className='loader'></div></div>}
//     {min && <Filter_ setgeners={setgeners} geners={gener} />}
//     <div className='minbtn' onClick={funmin}>
//        <span>{min ? "<" : ">"}</span>
//     </div>
//             <div className='diswraper'>
//               {/* The Grid */}
//               <div className='crdswrapper'>
//                 {movies.map(movie => (
//                   <Link key={movie.id} to={toggle === "movie" ? `/show/${movie.id}` : `/show_series/${movie.id}`}>
//                     <Img_card 
//                       imglnk={`https://image.tmdb.org/t/p/w185${movie.poster_path}`} 
//                       title={movie.title || movie.name} 
//                       date={movie.release_date || movie.first_air_date} 
//                     />
//                   </Link>
//                 ))}
//               </div>

//               {/* Load More Button - Now inside diswraper */}
//               {!loading && movies.length > 0 && (
//                 <button className='nextbtn' onClick={() => setPage(prev => prev + 1)}>
//                   Load More
//                 </button>
//               )}
//             </div>
//   </div>
// )


// }

//   // series---------------------------------------------------------

//  else if(toggle=="series")
//  return (
//   <div className={min ? "sidebar-visible" : "sidebar-hidden"}>
    
//     {loading && <div className='loader-container'><div className='loader'></div></div>}
//     {min && <Filter_ setgeners={setgeners} geners={gener} />}
//     <div className='minbtn' onClick={funmin}>
//        <span>{min ? "<" : ">"}</span>
//     </div>
//             <div className='diswraper'>
//               {/* The Grid */}
//               <div className='crdswrapper'>
//                 {movies.map(movie => (
//                   <Link key={movie.id} to={toggle === "movie" ? `/show/${movie.id}` : `/show_series/${movie.id}`}>
//                     <Img_card 
//                       imglnk={`https://image.tmdb.org/t/p/w185${movie.poster_path}`} 
//                       title={movie.title || movie.name} 
//                       date={movie.release_date || movie.first_air_date} 
//                     />
//                   </Link>
//                 ))}
//               </div>

//               {/* Load More Button - Now inside diswraper */}
//               {!loading && movies.length > 0 && (
//                 <button className='nextbtn' onClick={() => setPage(prev => prev + 1)}>
//                   Load More
//                 </button>
//               )}
//             </div>
//   </div>
// )


// }
