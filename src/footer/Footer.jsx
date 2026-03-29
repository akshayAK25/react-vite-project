import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="app-footer">

      <div className="container py-5">

        <div className="row gy-4">

          {/* LEFT - ABOUT */}
          <div className="col-lg-4 col-md-6">
            <h5 className="footer-heading">Buddy Theater</h5>
            <p className="footer-text">
              Discover trending movies and series, explore detailed episodes,
              and build your personal watchlist with ease.
            </p>
          </div>

          {/* CENTER - QUICK LINKS */}
          <div className="col-lg-4 col-md-6">
            <h6 className="footer-subheading">Quick Links</h6>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/fetch/popmovie">Popular Movies</Link></li>
              <li><Link to="/fetch/Popular_s">Popular Series</Link></li>
              <li><Link to="/wishlist">My List</Link></li>
            </ul>
          </div>

          {/* RIGHT - CONTACT */}
          <div className="col-lg-4 col-md-12">
            <h6 className="footer-subheading">Contact Us</h6>

            <div className="footer-contact-item">
              <i className="bi bi-geo-alt-fill me-2"></i>
              <span>
                221B Baker Street,<br />
                London, NW1 6XE,<br />
                United Kingdom
              </span>
            </div>

            <div className="footer-contact-item mt-3">
              <i className="bi bi-envelope-fill me-2"></i>
              <span>support@buddytheater.com</span>
            </div>

            <div className="footer-contact-item mt-2">
              <i className="bi bi-telephone-fill me-2"></i>
              <span>+44 20 7946 0958</span>
            </div>
          </div>

        </div>

        <hr className="footer-divider my-4" />

        <div className="text-center small footer-bottom">
          © {new Date().getFullYear()} Buddy Theater. All rights reserved.
        </div>

      </div>

    </footer>
  );
}