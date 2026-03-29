import React, { useState } from 'react'

export default function Img_card({ imglnk, title, date }) {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className='card-container'>
            <div className='crd'>
                
                {/* Image Section */}
                <div className="card-media">
                    
<div className={`imgloader ${isLoaded ? 'd-none' : ''}`}></div>
                    <img 
                        src={imglnk} 
                        alt={title} 
                        className={`crdimg ${isLoaded ? 'visible' : ''}`}
                        onLoad={() => setIsLoaded(true)}
                    />
                </div>

                {/* Content Section */}
                <div className='card-info'> 
                    <p className='cname'>{title}</p>
                    <p className='cdate'>{date}</p>
                </div>

            </div>
        </div>
    )
}




// import React, { useState } from 'react'

// export default function Img_card({ imglnk, title, date }) {
//     const [isLoaded, setIsLoaded] = useState(false);
    
//     return (
//         <div className='card-container'>
//             <div className='crd'>
//                 {/* Image Section */}
//                 <div className="card-media">
//                     {!isLoaded && <div className="imgloader"></div>}
//                     <img 
//                         src={imglnk} 
//                         alt={title} 
//                         className={`crdimg ${isLoaded ? 'visible' : 'hidden'}`}
//                         onLoad={() => setIsLoaded(true)}  
//                     />
//                 </div>

//                 {/* Content Section */}
//                 <div className='card-info'> 
//                     <p className='cname'>{title}</p>
//                     <p className='cdate'>{date}</p>
//                 </div>
//             </div>
//         </div>
//     )
// }
















// import React, { useState } from 'react'

// export default function Img_card(props) {
//     const [isLoaded, setIsLoaded] = useState(false);
//     // console.log(props);
    
//     let imglnk=props.imglnk
//     let title =props.title
//     let date=props.date
//   return (
//     <div>
        
//       <div className='crd' style={{"width":"200px","display":"flex","gap":"1px", "flexDirection": "column", "height": "100%","minHeight":"400px","borderRadius":"20px","overflow":"hidden",backgroundColor:"white" }}>
//         {
          
//         !isLoaded && <div className="imgloader" style={{ "width":"200px","height":"300px" }}></div>}
//         <img src={imglnk} alt="" className='crdimg' style={{"display": isLoaded ? "block" : "none"}}
//          onLoad={() => setIsLoaded(true)}  />
//         <div style={{ "flexGrow":"1", "padding": "10px" }}> 
//             <p className='cname' style={{ "color": "black", "margin": "0" }}>{props.title}</p>
//         </div>
//             <p className='cdate'>{date}</p>
//       </div>
//     </div>
//   )
// }
