import React from "react";
import { Link } from "react-router-dom";

export default function AboutUs() {
  return (
    <div className="about-page text-white">

      {/* HERO SECTION */}
      {/* <section className="about-hero text-center d-flex align-items-center justify-content-center">
        <div>
          <h1 className="fw-bold display-4 mb-3">
            Discover. Explore. Experience.
          </h1>
          <p className="lead text-white-50">
            Your ultimate destination for movies and TV series discovery.
          </p>
        </div>
      </section> */}
      <section className="about-hero">
  <div className="position-relative z-1">
    <h1 className="fw-bold display-4 mb-3">
      Discover. Explore. Experience.
    </h1>
    <p className="lead text-white-50">
      Your ultimate destination for movies and TV series discovery.
    </p>
  </div>
</section>

      {/* WHO WE ARE */}
      <section className="container py-5">
        <div className="glass-section p-5">
          <h2 className="section-title mb-4">Who We Are</h2>
          <p className="section-text">
            Buddy Theater is a modern entertainment discovery platform
            designed to help users explore trending movies and series with ease.
            Built using React and powered by the TMDB API, our goal is to
            provide a seamless, elegant, and immersive browsing experience.
          </p>
          <p className="section-text">
            We focus on clean design, smooth performance, and intuitive
            navigation to make discovering your next favorite show effortless.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="container pb-5">
        <div className="glass-section p-5">
          <h2 className="section-title mb-4">Our Mission</h2>
          <p className="section-text">
            Our mission is to simplify entertainment discovery by providing
            a fast, responsive, and user-friendly platform where users can:
          </p>
          <ul className="mission-list mt-3">
            <li>Browse trending and top-rated content</li>
            <li>Explore detailed episode information</li>
            <li>Search instantly with live results</li>
            <li>Create and manage a personalized watchlist</li>
          </ul>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="container pb-5">
        <h2 className="text-center section-title mb-5">Why Choose Buddy Theater?</h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card p-4 text-center">
              <i className="bi bi-lightning-charge-fill feature-icon"></i>
              <h5 className="mt-3">Fast & Responsive</h5>
              <p className="text-white-50 small">
                Optimized performance for seamless browsing across devices.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card p-4 text-center">
              <i className="bi bi-search feature-icon"></i>
              <h5 className="mt-3">Smart Search</h5>
              <p className="text-white-50 small">
                Instant live search with real-time results powered by TMDB.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card p-4 text-center">
              <i className="bi bi-heart-fill feature-icon"></i>
              <h5 className="mt-3">Personal Watchlist</h5>
              <p className="text-white-50 small">
                Save and manage your favorite movies and series easily.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section text-center py-5">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-4">
              <h2 className="fw-bold">10K+</h2>
              <p className="text-white-50">Movies & Series</p>
            </div>

            <div className="col-md-4">
              <h2 className="fw-bold">99%</h2>
              <p className="text-white-50">Uptime Performance</p>
            </div>

            <div className="col-md-4">
              <h2 className="fw-bold">24/7</h2>
              <p className="text-white-50">Entertainment Access</p>
            </div>

          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="container text-center py-5">
        <div className="glass-section p-5">
          <h2 className="mb-3">Ready to Explore?</h2>
          <p className="text-white-50 mb-4">
            Start discovering trending movies and series today.
          </p>
          <Link to="/" className="btn btn-primary rounded-pill px-4">
            Explore Now
          </Link>
        </div>
      </section>

    </div>
  );
}