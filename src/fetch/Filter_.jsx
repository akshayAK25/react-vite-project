

import React from 'react';

export default function Filter_({ setgeners, geners, type,setPage,setMovies }) {
    const movieGenres = [
        { generid: "28", genrname: "Action" }, { generid: "12", genrname: "Adventure" },
        { generid: "16", genrname: "Animation" }, { generid: "35", genrname: "Comedy" },
        { generid: "80", genrname: "Crime" }, { generid: "99", genrname: "Documentary" },
        { generid: "18", genrname: "Drama" }, { generid: "10751", genrname: "Family" },
        { generid: "14", genrname: "Fantasy" }, { generid: "36", genrname: "History" },
        { generid: "27", genrname: "Horror" }, { generid: "10402", genrname: "Music" },
        { generid: "9648", genrname: "Mystery" }, { generid: "10749", genrname: "Romance" },
        { generid: "878", genrname: "Sci-Fi" }, { generid: "10770", genrname: "TV Movie" },
        { generid: "53", genrname: "Thriller" }, { generid: "10752", genrname: "War" },
        { generid: "37", genrname: "Western" }
    ];

    const tvGenres = [
        { generid: "10759", genrname: "Action & Adventure" },
        { generid: "16", genrname: "Animation" },
        { generid: "35", genrname: "Comedy" },
        { generid: "80", genrname: "Crime" },
        { generid: "18", genrname: "Drama" },
        { generid: "10765", genrname: "Sci-Fi & Fantasy" },
        { generid: "9648", genrname: "Mystery" },
        { generid: "10768", genrname: "War & Politics" }
    ];

    const currentList = type === "movie" ? movieGenres : tvGenres;

    function toggleGenre(id) {
        geners.includes(id) 
            ? setgeners(geners.filter(item => item !== id)) 
            : setgeners([...geners, id]);
    }

    return (
        <div className='filter-sidebar'>
            <div className='filter-content'>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className='filter-title m-0'>
                        {type === "movie" ? "Movie" : "TV"} <span className="text">Genres</span>
                    </h3>
                    {geners.length > 0 && (
                        <button 
                            className="btn btn-link btn-sm text-danger text-decoration-none p-0 fw-bold"
                            onClick={() => {
                                setgeners([]);
                                setPage(1);
                                setMovies([]);
                            }}
                            >
                            Reset
                            </button>
                    )}
                </div>

                <div className='genre-grid'>
                    {currentList.map((cv) => (
                        <button 
                            key={cv.generid}
                            className={`genre-btn ${geners.includes(cv.generid) ? 'active' : ''}`}
                            onClick={() => toggleGenre(cv.generid)}
                        >
                            {cv.genrname}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="sidebar-footer mt-5 pt-3 border-top border-secondary border-opacity-25">
                <p className="text-secondary small">Filter content by selecting multiple genres above.</p>
            </div>
        </div>
    )
}






// export default function Filter_({ setgeners, geners, type }) {
//     const movieGenres = [
//         { generid: "28", genrname: "Action" },
//         { generid: "12", genrname: "Adventure" },
//         { generid: "16", genrname: "Animation" },
//         { generid: "35", genrname: "Comedy" },
//         { generid: "80", genrname: "Crime" },
//         { generid: "99", genrname: "Documentary" },
//         { generid: "18", genrname: "Drama" },
//         { generid: "10751", genrname: "Family" },
//         { generid: "14", genrname: "Fantasy" },
//         { generid: "36", genrname: "History" },
//         { generid: "27", genrname: "Horror" },
//         { generid: "10402", genrname: "Music" },
//         { generid: "9648", genrname: "Mystery" },
//         { generid: "10749", genrname: "Romance" },
//         { generid: "878", genrname: "Science Fiction" },
//         { generid: "10770", genrname: "TV Movie" },
//         { generid: "53", genrname: "Thriller" },
//         { generid: "10752", genrname: "War" },
//         { generid: "37", genrname: "Western" }
//     ];

//     const tvGenres = [
//         { generid: "10759", genrname: "Action & Adventure" },
//         { generid: "16", genrname: "Animation" },
//         { generid: "35", genrname: "Comedy" },
//         { generid: "80", genrname: "Crime" },
//         { generid: "18", genrname: "Drama" },
//         { generid: "10765", genrname: "Sci-Fi & Fantasy" }
//     ];

//     const currentList = type === "movie" ? movieGenres : tvGenres;

//     function toggleGenre(id) {
//         geners.includes(id) 
//             ? setgeners(geners.filter(item => item !== id)) 
//             : setgeners([...geners, id]);
//     }

//     return (
//         <div className='filter-sidebar'>
//             <div className='filter-content'>
//                 <h3 className='filter-title'>{type === "movie" ? "Movie" : "TV"} Genres</h3>
//                 <div className='genre-grid'>
//                     {currentList.map((cv) => (
//                         <button 
//                             key={cv.generid}
//                             className={`genre-btn ${geners.includes(cv.generid) ? 'active' : ''}`}
//                             onClick={() => toggleGenre(cv.generid)}
//                         >
//                             {cv.genrname}
//                         </button>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     )
// }





// import React from 'react'

// export default function Filter_({ setgeners, geners }) {
//     const allgeners = [
//         { generid: "28", genrname: "Action" },
//         { generid: "12", genrname: "Adventure" },
//         { generid: "16", genrname: "Animation" },
//         { generid: "35", genrname: "Comedy" },
//         { generid: "80", genrname: "Crime" },
//         { generid: "99", genrname: "Documentary" },
//         { generid: "18", genrname: "Drama" },
//         { generid: "10751", genrname: "Family" },
//         { generid: "14", genrname: "Fantasy" },
//         { generid: "36", genrname: "History" },
//         { generid: "27", genrname: "Horror" },
//         { generid: "10402", genrname: "Music" },
//         { generid: "9648", genrname: "Mystery" },
//         { generid: "10749", genrname: "Romance" },
//         { generid: "878", genrname: "Science Fiction" },
//         { generid: "10770", genrname: "TV Movie" },
//         { generid: "53", genrname: "Thriller" },
//         { generid: "10752", genrname: "War" },
//         { generid: "37", genrname: "Western" }
//     ];

//     function toggleGenre(id) {
//         if (geners.includes(id)) {
//             setgeners(geners.filter(item => item !== id));
//         } else {
//             setgeners([...geners, id]);
//         }
//     }

//     return (
//         <div className='filter-sidebar'>
//             <div className='filter-content'>
//                 <h3 className='filter-title'>Genres</h3>
//                 <div className='genre-grid'>
//                     {allgeners.map((cv) => (
//                         <button 
//                             key={cv.generid}
//                             // Apply 'active' class if the genre is selected
//                             className={`genre-btn ${geners.includes(cv.generid) ? 'active' : ''}`}
//                             onClick={() => toggleGenre(cv.generid)}
//                         >
//                             {cv.genrname}
//                         </button>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     )
// }


























// import React, { useState } from 'react'

// export default function Filter_({setgeners,geners}) {

//     // let [geners,setgeners]=useState([])
//     let allgeners=[
//   { generid: "28", genrname: "Action" },
//   { generid: "12", genrname: "Adventure" },
//   { generid: "16", genrname: "Animation" },
//   { generid: "35", genrname: "Comedy" },
//   { generid: "80", genrname: "Crime" },
//   { generid: "99", genrname: "Documentary" },
//   { generid: "18", genrname: "Drama" },
//   { generid: "10751", genrname: "Family" },
//   { generid: "14", genrname: "Fantasy" },
//   { generid: "36", genrname: "History" },
//   { generid: "27", genrname: "Horror" },
//   { generid: "10402", genrname: "Music" },
//   { generid: "9648", genrname: "Mystery" },
//   { generid: "10749", genrname: "Romance" },
//   { generid: "878", genrname: "Science Fiction" },
//   { generid: "10770", genrname: "TV Movie" },
//   { generid: "53", genrname: "Thriller" },
//   { generid: "10752", genrname: "War" },
//   { generid: "37", genrname: "Western" }
// ];

//     function addgener(e){
//            console.log( e.target.id);
//            if(geners.includes(e.target.id)){
//             const val =(e.target.id);
//             const filteredItems = geners.filter(item => item !== val);
//             setgeners(filteredItems)
//             console.log(geners);
//            }
//            else{
//                setgeners([...geners,e.target.id])
//            }

//     }
//     console.log(geners);
    

//   return (
//     <div>
//       <div className='filter'>
//         <div className='gener'>
//         <div className='filtertitle'>gener</div>
//         <div className='generelements'>
//           {
//             allgeners.map((cv,i)=>{
//               cv.generid
//               return <button onClick={addgener} id={cv.generid} key={i} >{cv.genrname}</button>
//             })
//           }
         
//         </div>
//         </div>


//       </div>
//     </div>
//   )
// }
