

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Img_card from '../../card/Img_card';

export default function Popular() { 
  const [pop_data, setpop] = useState([]);
  const [loading, setload] = useState(true);
  useEffect(() => {
 axios.get(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=1`, {
      headers: {
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
        'Accept': 'application/json'
      }
  }).then(response => {
      setpop(response.data.results);
      setload(false);
    });
  }, []);

  if (loading) return (
  <div className='loader-container'>
  <div className='loader'></div>
  </div>
  )
  
  return (
    <div className='trending-section'>
      <div className='trending-header'>
      <h2 >Popular</h2> 
      </div>
      <div className='horizontal-scroll-container no-scrollbar'>  
          <div className="trending-list">
            {pop_data.map((cv) => (
              <Link key={cv.id} to={`/show/${cv.id}`} className="trending-card-link"> 
                {/* FIX: Fixed width wrapper prevents uneven sizing */}
                <div className='card-size-wrapper'>
                    <Img_card 
                      imglnk={`https://image.tmdb.org/t/p/w185${cv.poster_path}`} 
                      title={cv.title} 
                      date={cv.release_date} 
                    />
                </div>
              </Link>
            ))}
          </div>
      </div>
    </div>
  );
}





// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Link } from 'react-router-dom';
// import Img_card from '../../card/Img_card';

// export default function Popular() {
//   const [pop_data, setpop] = useState([]);
//   const [loding, setload] = useState(true);

//   useEffect(() => {
// axios.get(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=1`, {
//       headers: {
//         'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//         'Accept': 'application/json'
//       }
//     })
//     .then(response => {
//       setpop(response.data.results);
//       setload(false);
//     })
//     .catch(error => {
//       console.error(error);
//       setload(false);
//     });
//   }, []);

//   if (loding) return <div className='loader'></div>;

//   return (
//     <div className='trending-section'> {/* Use same section padding */}
//       <h2 className='trending-header'>Popular</h2> 
//       {/* 1. This container enables horizontal scrolling */}
// <div className="horizontal-scroll-container no-scrollbar pb-3">
//   <div className="trending-list">
//     {pop_data.map((cv) => (
//       <Link 
//         key={cv.id} 
//         to={cv.media_type === "tv" || !cv.title ? `/show_series/${cv.id}` : `/show/${cv.id}`}
//         className="trending-card-link"
//       >
//         <div className="card-size-wrapper">
//           <Img_card 
//             imglnk={`https://image.tmdb.org/t/p/w185${cv.poster_path}`} 
//             title={cv.title || cv.name} 
//             date={cv.release_date || cv.first_air_date} 
//           />
//         </div>
//       </Link>
//     ))}
//   </div>
// </div>

//     </div>
//   );
// }











// 




// import React from 'react'
// import axios from 'axios'
// import { useState } from 'react';
// import { useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import Img_card from '../../card/Img_card';
// export default function Popular() {

// let [next,setnext]=useState(1)


// let [pop_data,setpop]=useState([]); 
 
// let [loding,setload]=useState(true)
// useEffect(()=>{
// axios.get(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=${next}`, {
//   headers: {
//     'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//     'Accept': 'application/json'
//   }
// })
// .then(response => {
//   console.table(response.data.results)
// setpop(response.data.results);
// setload(false)
// // setimg(response.data.results.backdrop_path);
// // console.log(response.data.results.poster_path)
// })
// // .then(data => console.log(data.results))
// .catch(error => console.error(error));
// },[next])


// if(loding){
 
//   return(
//     <h1>loading</h1>
//   )
// }

// else{

//   return (
//     <div>
//       <h1>popular({next})</h1> 
//         <div className='no-scrollbar' style={{}}>  
//             <div style={{"display":"flex","flexWrap":"wrap","gap":"20px"}}>
//             {pop_data.map((cv,i)=>{
//               return( <Link key={cv.id} to={`/show/${cv.id}`}     style={{ display: "flex", textDecoration: "none" }} > 
//                 <div>
//                     <Img_card imglnk={`https://image.tmdb.org/t/p/w185${cv.poster_path}`} title={cv.title} date={cv.release_date}/>
//                 </div>
//                 </Link> )
//             }
//             )}

//           </div>
//       </div>
//       <button onClick={()=>setnext(next=>next>1?next-1:1)}>prv</button>
//       <button onClick={()=>setnext(next=>next+1)}>next</button>
//       <h1>hoi</h1>
//     </div>
//   )
// }
// }




















