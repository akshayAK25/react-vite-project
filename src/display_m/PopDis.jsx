import React, { useState } from 'react'
import M_Popular from '../movies/M_Popular'
import NavBar from '../nav/NavBar'
export default function PopDis() {

    let [pg,setpg]=useState([1])


  return (
    <div>
        {
            pg.map((cv,i)=>{
                return <M_Popular page={i+1} />
            })
        }

<button onClick={() => { setpg([...pg, 1]) }} style={{"margin":"50px"}}>next page</button>

    </div>
  )
}
