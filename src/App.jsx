import React from 'react'
import M_Popular from './movies/M_Popular'
import Show from './show/Show'
import { BrowserRouter as Router, Routes, Route,NavLink } from "react-router-dom"
import "./App.css"
import Home from './home/Home'
import NavBar from './nav/NavBar'
import PopDis from './display_m/PopDis'
import Fetch_dis from './fetch/Fetch_dis'
import Wishlist from './show/Wishlist'
import AllEpisodes from './show/AllEpisodes'
import Footer from './footer/Footer'
import Contact from './nav/Contact'
import AboutUs from './nav/AboutUs'

export default function App() {

  return (
    <Router>
      <NavBar/>
      <Routes>
        <Route path="/show_series/:id" element={<Show/>} />
        <Route path="/show/:id" element={<Show/>} />
        <Route path="/fetch/:type" element={<Fetch_dis/>} />
        <Route path="/" element={<Home/>} />
        <Route path="/M_popdis" element={<PopDis/>} />
        <Route path="/wishlist" element={<Wishlist />} /> 
        <Route path="/all-episodes/:id" element={<AllEpisodes />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
        <Footer />
    </Router>
      
  )
}






// ---------------------------------------------------------------------------------------



