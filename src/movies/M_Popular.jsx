import React from 'react'
import axios from 'axios'
import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Img_card from '../card/Img_card';
export default function M_Popular(props) {

let [next,setnext]=useState(1)
let [pop_data,setpop]=useState([]); 
let [loding,setload]=useState(true);

console.log(props.page);
useEffect(()=>{
axios.get(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=${props.page}`, {
  headers: {
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjY2NjQ1MTBlN2JkZDdmMjNiYWUyZjU1YTFjNzAxNiIsIm5iZiI6MTc2NzcxMTQwNS41OTEsInN1YiI6IjY5NWQyMmFkYWQ3MzMwOTA1ZjlmMmNmZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PgNR1sdiSzfbtI3eaLM-eUWaO023DpCXwK-uBSQPLWc',
    'Accept': 'application/json'
  }
})
.then(response => {
  console.log(response.data.results)
setpop(response.data.results);
setload(false) 
// setimg(response.data.results.backdrop_path);
// console.log(response.data.results.poster_path)
})
// .then(data => console.log(data.results))
.catch(error => console.error(error));
},[next])


if(loding){
 
  return(
    <div style={{"display":"flex","justifyContent":"center","marginTop":"20px"}}>  
    <div className='loader' style={{"alignSelf":"center"}}></div>
    </div>
  )
}


else{

  return (
    <div>
      {/* <h1>popular({next})</h1>  */}
        <div className='no-scrollbar' style={{}}>  
            <div style={{"display":"flex","flexWrap":"wrap","gap":"20px","justifyContent":"center","margin":"20px"}}>
            {pop_data.map((cv,i)=>{
              return( <Link key={cv.id} to={`/show/${cv.id}`}  style={{"flexGrow":"1","flexBasis":"100px"}}    > 
                   <Img_card imglnk={`https://image.tmdb.org/t/p/w185${cv.poster_path}`} title={cv.title} date={cv.release_date} />
                </Link> )
            }
            )}

          </div>
      </div>
      {/* <button onClick={()=>setnext(next=>next>1?next-1:1)}>prv</button>
      <button onClick={()=>setnext(next=>next+1)}>next</button> */}
    </div>
  )
}
}





























