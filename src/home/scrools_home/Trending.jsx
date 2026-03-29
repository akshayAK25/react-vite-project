import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Img_card from '../../card/Img_card';

export default function Trending() {
  const [timwin, settimwin] = useState("day");
  const [pop_data, setpop] = useState([]);

  useEffect(() => {
    axios.get(`https://api.themoviedb.org/3/trending/all/${timwin}?language=en-US`, {
      headers: {
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
        'Accept': 'application/json'
      }
    })
    .then(response => {
      setpop(response.data.results);
    })
    .catch(error => console.error(error));
  }, [timwin]);

  return (
    <div className="trending-section">
      <div className="trending-header">
  <h2>Trending</h2> {/* Keep H2 only for the text */}
  <div className="toggle-container">
    <button 
      className={timwin === "day" ? "active-btn" : ""} 
      onClick={() => settimwin("day")}
    >
      Today
    </button>
    <button 
      className={timwin === "week" ? "active-btn" : ""} 
      onClick={() => settimwin("week")}
    >
      This Week
    </button>
  </div>
</div>


      <div className="horizontal-scroll-container no-scrollbar pb-3">
        <div className="trending-list">
          {pop_data.map((cv) => (
            <Link 
              key={cv.id} 
              to={cv.media_type === "tv" || !cv.title ? `/show_series/${cv.id}` : `/show/${cv.id}`}
              className="trending-card-link"
            >
              <div className="card-size-wrapper">
                <Img_card 
                  imglnk={`https://image.tmdb.org/t/p/w185${cv.poster_path}`} 
                  title={cv.title || cv.name} 
                  date={cv.release_date || cv.first_air_date} 
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}


// /t/p/w185$


























// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom';
// import Img_card from '../../card/Img_card';


// export default function Trending() {

// let [timwin,settimwin]=useState("day")


// let [pop_data,setpop]=useState([]); 
// let [img_data,setimg]=useState([]);   

// useEffect(()=>{
// axios.get(`https://api.themoviedb.org/3/trending/all/${timwin}`, {
//   headers: {
//     'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
//     'Accept': 'application/json'
//   }
// })
// .then(response => {
//   console.log(response.data)
// setpop(response.data.results);
// // setimg(response.data.results.backdrop_path);
// // console.log(response.data.results.poster_path)
// })
// // .then(data => console.log(data.results))
// .catch(error => console.error(error));
// },[timwin])





//   return (
//     <div>
//       <h1>trending({timwin})</h1> 
//         <button onClick={()=>settimwin(timwin=>"week")}>week</button>
//       <button onClick={()=>settimwin(timwin=>"day")}>day</button>
//         <div className='no-scrollbar'>  
//             <div style={{"display":"flex","gap":"20px"}}>
//             {pop_data.map((cv,i)=>{
//               return( <Link key={cv.id} to={`/show/${cv.id}`}> <div style={{width:'200px',height: '300px'}}>
//                     <Img_card imglnk={`https://image.tmdb.org/t/p/w185${cv.poster_path}`} title={cv.title} date={cv.release_date} />
//                     </div>
//                 </Link> )
//             }
//             )}

//           </div>
//       </div>


      
//     </div>
//   )
// }
