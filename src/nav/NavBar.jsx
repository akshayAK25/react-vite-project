

import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo-3.png';
import { login, signup, logout } from '../wishlist/auth'; 
import SearchBar from './SearchBar';


export default function NavBar() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')));
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleAuth = (type) => {
    const res = type === 'login' ? login(formData.email, formData.password) : signup(formData.email, formData.password);
    if (res.success) {
      setUser(JSON.parse(localStorage.getItem('currentUser')));
      window.location.reload();
    } else {
      alert(res.msg);
    }
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/');
  };

  return (
    <>
      {/* Redesigned Glassmorphic Navbar */}
      <nav className="navbar navbar-expand-md navbar-dark sticky-top custom-navbar">
        <div className="container-fluid px-lg-5">
          {/* Logo with slight glow */}
          <NavLink to="/" className="navbar-brand me-4 logo-container">
            <img src={logo} className='logo' alt='logo' style={{ height: '55px', filter: 'drop-shadow(0 0 5px rgba(200,0,255,0.5))' }} />
          </NavLink>

          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
              <div className="nav-left">

            <ul className="navbar-nav gap-2">
              
              {/* Movies Dropdown */}
              <li className="nav-item dropdown custom-nav-item">
                <a className="nav-link dropdown-toggle text-white-50 fw-medium" href="#" role="button" data-bs-toggle="dropdown">
                  Movies
                </a>
                <ul className="dropdown-menu dropdown-menu-dark glass-dropdown animate slideIn">
                  <li><NavLink to="/fetch/popmovie" className="dropdown-item"> Popular</NavLink></li>
                  <li><NavLink to="/fetch/topmovies" className="dropdown-item">Top Rated</NavLink></li>
                  <li><NavLink to="/fetch/nowplaying" className="dropdown-item">Now Playing</NavLink></li>
                  <li><NavLink to="/fetch/upcmgmovies" className="dropdown-item">Upcoming</NavLink></li>
                </ul>
              </li>

              {/* Series Dropdown */}
              <li className="nav-item dropdown custom-nav-item">
                <a className="nav-link dropdown-toggle text-white-50 fw-medium" href="#" role="button" data-bs-toggle="dropdown">
                  Series
                </a>
                <ul className="dropdown-menu dropdown-menu-dark glass-dropdown animate slideIn">
                  <li><NavLink to="/fetch/AiringToday" className="dropdown-item"> Airing Today</NavLink></li>
                  <li><NavLink to="/fetch/OnTheAir" className="dropdown-item">On The Air</NavLink></li>
                  <li><NavLink to="/fetch/Popular_s" className="dropdown-item">Popular</NavLink></li>
                  <li><NavLink to="/fetch/TopRated_s" className="dropdown-item"> Top Rated</NavLink></li>
                </ul>
              </li>
              
              <li className="nav-item">
                <NavLink to="/about" className="nav-link text-white-50">About</NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/contact" className="nav-link text-white-50">Contact</NavLink>
              </li>


            </ul>
            </div>
            {/* serch -------------------- */}
        <div className="nav-center">
          <SearchBar />
        </div>           
         {/* --------------------- */}
            {/* Right Side: Auth & Wishlist */}
            <div className="nav-right">
              {user ? (
                <div className="auth-user-section d-flex align-items-center bg-white bg-opacity-10 rounded-pill px-3 py-1">
                  <NavLink to="/wishlist" className="nav-link text-white small me-3 wishlist-link">
                    <span className="heart-icon"><i class="bi bi-suit-heart-fill"></i></span> My List
                  </NavLink>
                  <div className="user-info d-flex align-items-center border-start border-secondary ps-3">
                    <span className="text-secondary small me-3 user-email-display">
                      {user.email.split('@')[0]}
                    </span>
                    <button className="btn btn-link text-danger text-decoration-none p-0 logout-btn" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right"></i>
                    </button>
                  </div>
                </div>
              ) : (
                <button className="btn btn-primary auth-btn rounded-pill px-4 shadow" data-bs-toggle="modal" data-bs-target="#authModal">
                  Get Started
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

{/* Auth Modal Redesign - Frosted Glass Theme */}
<div className="modal fade" id="authModal" tabIndex="-1">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content glass-modal border-0 shadow-lg">
      <div className="modal-body p-5">
        
        {/* Decorative Glow Elements behind the glass */}
        <div className="modal-glow-1"></div>
        <div className="modal-glow-2"></div>

        <div className="text-center mb-4 position-relative">
          <h2 className="fw-bold mb-1 text-white">Welcome <span className="text">Back</span></h2>
          <p className="text-white-50 small">Sign in to sync your library across devices</p>
        </div>

        <div className="mb-3 position-relative">
          <input 
            type="email" 
            className="form-control auth-input-glass" 
            placeholder="Email Address" 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="mb-4 position-relative">
          <input 
            type="password" 
            className="form-control auth-input-glass" 
            placeholder="Password" 
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <div className="d-grid gap-3 position-relative">
          <button 
            className="btn btn-primary-glow btn-lg rounded-pill fw-bold py-3" 
            onClick={() => handleAuth('login')} 
            data-bs-dismiss="modal"
          >
            Login
          </button>
          <button 
            className="btn btn-outline-glass btn-lg rounded-pill fw-bold py-3" 
            onClick={() => handleAuth('signup')} 
            data-bs-dismiss="modal"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  </div>
</div>


    </>
  );
}




// import React, { useState, useEffect } from 'react';
// import { NavLink, Link, useNavigate } from 'react-router-dom';
// import logo from '../assets/logo.png';
// import { login, signup, logout } from '../wishlist/auth'; // Import your auth helpers

// export default function NavBar() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')));
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleAuth = (type) => {
//     const res = type === 'login' ? login(formData.email, formData.password) : signup(formData.email, formData.password);
//     if (res.success) {
//       setUser(JSON.parse(localStorage.getItem('currentUser')));
//       window.location.reload();
//     } else {
//       alert(res.msg);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     setUser(null);
//     navigate('/');
//   };

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbar-dark bg-black px-4 sticky-top border-bottom border-secondary">
//         <div className="container-fluid">
//           {/* Logo */}
//           <NavLink to="/" className="navbar-brand me-4">
//             <img src={logo} className='logo' alt='logo' style={{ height: '40px' }} />
//           </NavLink>

//           {/* Mobile Toggle */}
//           <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
              
//               {/* Movies Dropdown */}
//               <li className="nav-item dropdown custom-dropdown">
//                 <a className="nav-link dropdown-toggle text-white fw-semibold" href="#" role="button" data-bs-toggle="dropdown">
//                   Movies
//                 </a>
//                 <ul className="dropdown-menu dropdown-menu-dark shadow-lg border-secondary">
//                   <li><NavLink to="/fetch/popmovie" className="dropdown-item">Popular</NavLink></li>
//                   <li><NavLink to="/fetch/topmovies" className="dropdown-item">Top Rated</NavLink></li>
//                   <li><NavLink to="/fetch/nowplaying" className="dropdown-item">Now Playing</NavLink></li>
//                   <li><NavLink to="/fetch/upcmgmovies" className="dropdown-item">Upcoming</NavLink></li>
//                 </ul>
//               </li>

//               {/* Series Dropdown */}
//               <li className="nav-item dropdown custom-dropdown">
//                 <a className="nav-link dropdown-toggle text-white fw-semibold" href="#" role="button" data-bs-toggle="dropdown">
//                   Series
//                 </a>
//                 <ul className="dropdown-menu dropdown-menu-dark shadow-lg border-secondary">
//                   <li><NavLink to="/fetch/AiringToday" className="dropdown-item">Airing Today</NavLink></li>
//                   <li><NavLink to="/fetch/OnTheAir" className="dropdown-item">On The Air</NavLink></li>
//                   <li><NavLink to="/fetch/Popular_s" className="dropdown-item">Popular</NavLink></li>
//                   <li><NavLink to="/fetch/TopRated_s" className="dropdown-item">Top Rated</NavLink></li>
//                 </ul>
//               </li>
//             </ul>

//             {/* Right Side: Auth & Wishlist */}
//             <div className="d-flex align-items-center gap-3">
//               {user ? (
//                 <>
//                   <NavLink to="/wishlist" className="btn btn-outline-light btn-sm border-0 d-flex align-items-center gap-2">
//                     <span className="text-danger">❤️</span> Wishlist
//                   </NavLink>
//                   <div className="vr text-secondary mx-2" style={{height: '20px'}}></div>
//                   <span className="text-secondary small d-none d-md-inline">
//                     {user.email.split('@')[0]}
//                   </span>
//                   <button className="btn btn-outline-danger btn-sm px-3" onClick={handleLogout}>Logout</button>
//                 </>
//               ) : (
//                 <button className="btn btn-primary btn-sm px-4 rounded-pill" data-bs-toggle="modal" data-bs-target="#authModal">
//                   Login / Signup
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Auth Modal (Shared Login/Signup) */}
//       <div className="modal fade" id="authModal" tabIndex="-1">
//         <div className="modal-dialog modal-dialog-centered">
//           <div className="modal-content bg-dark text-white border-secondary shadow-lg">
//             <div className="modal-header border-0 pb-0">
//               <h5 className="modal-title fw-bold">Welcome to WATCHIT</h5>
//               <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
//             </div>
//             <div className="modal-body p-4">
//               <div className="mb-3">
//                 <label className="form-label small text-secondary">Email Address</label>
//                 <input 
//                   type="email" 
//                   className="form-control bg-black text-white border-secondary" 
//                   placeholder="name@example.com" 
//                   onChange={(e) => setFormData({...formData, email: e.target.value})}
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="form-label small text-secondary">Password</label>
//                 <input 
//                   type="password" 
//                   className="form-control bg-black text-white border-secondary" 
//                   placeholder="••••••••" 
//                   onChange={(e) => setFormData({...formData, password: e.target.value})}
//                 />
//               </div>
//               <div className="d-grid gap-2">
//                 <button className="btn btn-primary fw-bold py-2" onClick={() => handleAuth('login')} data-bs-dismiss="modal">Login</button>
//                 <button className="btn btn-outline-secondary text-white fw-bold py-2" onClick={() => handleAuth('signup')} data-bs-dismiss="modal">Create Account</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }






// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { login, signup, logout } from '../wishlist/auth'; // Import the helper functions we made

// export default function Navbar() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')));
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const navigate = useNavigate();

//   const handleAuth = (type) => {
//     const res = type === 'login' ? login(formData.email, formData.password) : signup(formData.email, formData.password);
//     if (res.success) {
//       setUser(JSON.parse(localStorage.getItem('currentUser')));
//       alert(`${type} Successful!`);
//       window.location.reload(); // Refresh to update UI
//     } else {
//       alert(res.msg);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     setUser(null);
//     navigate('/');
//   };

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 border-bottom border-secondary sticky-top">
//         <Link className="navbar-brand fw-bold text-primary" style={{fontSize:'1.5rem'}} to="/">WATCHIT</Link>
        
//         <div className="ms-auto d-flex align-items-center gap-3">
//           <Link className="nav-link text-white" to="/">Home</Link>
          
//           {user ? (
//             <>
//               <Link className="nav-link text-white" to="/wishlist">Wishlist ❤️</Link>
//               <span className="text-secondary small">Hi, {user.email.split('@')[0]}</span>
//               <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Logout</button>
//             </>
//           ) : (
//             <>
//               <button className="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#authModal">Login</button>
//             </>
//           )}
//         </div>
//       </nav>

//       {/* Login/Signup Modal */}
//       <div className="modal fade" id="authModal" tabIndex="-1" aria-hidden="true">
//         <div className="modal-dialog modal-dialog-centered">
//           <div className="modal-content bg-dark text-white border-secondary">
//             <div className="modal-header border-secondary">
//               <h5 className="modal-title">Join WATCHIT</h5>
//               <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
//             </div>
//             <div className="modal-body">
//               <input 
//                 type="email" 
//                 className="form-control mb-3 bg-secondary text-white border-0" 
//                 placeholder="Email" 
//                 onChange={(e) => setFormData({...formData, email: e.target.value})}
//               />
//               <input 
//                 type="password" 
//                 className="form-control mb-3 bg-secondary text-white border-0" 
//                 placeholder="Password" 
//                 onChange={(e) => setFormData({...formData, password: e.target.value})}
//               />
//               <div className="d-grid gap-2">
//                 <button className="btn btn-primary" onClick={() => handleAuth('login')} data-bs-dismiss="modal">Login</button>
//                 <button className="btn btn-outline-light" onClick={() => handleAuth('signup')} data-bs-dismiss="modal">Sign Up</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }




// import React, { useState } from 'react'
// import { Routes,Route,BrowserRouter as Router,NavLink,Outlet} from 'react-router-dom'
// import logo from '../assets/logo.png'; 

// export default function NavBar() {

//   return (
//     <>
//      <nav className='navstyle'  >
//         <NavLink to="/"  className="navlink"><img src={logo} className='logo' alt='logo'></img></NavLink>
//         <div className='drop'>Movies
          
//         <span className='opts'>
//         {/* <NavLink to="/M_popdis" className="navlink"> Popular</NavLink> */}
//         <NavLink to={`/fetch/popmovie`} className="navlink"> Popular</NavLink>
//         <NavLink to={`/fetch/topmovies`} className="navlink"> Top Rated</NavLink>
//         <NavLink to={`/fetch/nowplaying`} className="navlink"> Now Playing</NavLink>
//         <NavLink to={`/fetch/upcmgmovies`} className="navlink"> Upcoming</NavLink>
//         </span>
//         </div>
//         {/* ----------------------- */}
//         <div className='drop'>Series
          
//         <span className='opts'>
//         {/* <NavLink to="/M_popdis" className="navlink"> Popular</NavLink> */}
//         <NavLink to={`/fetch/AiringToday`} className="navlink"> Airing Today</NavLink>
//         <NavLink to={`/fetch/OnTheAir`} className="navlink"> On The Air</NavLink>
//         <NavLink to={`/fetch/Popular_s`} className="navlink"> Popular</NavLink>
//         <NavLink to={`/fetch/TopRated_s`} className="navlink"> Top Rated</NavLink>
//         </span>
//         </div>
//         {/* ----------------------- */}
//       </nav> 
      
//     </>
//   )
// }
