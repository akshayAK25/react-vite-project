import React from "react";

export default function Contact() {
  return (
    <div className="container py-5 text-white">

      <div className="contact-card p-5 shadow-lg">
        <h2 className="fw-bold mb-4 border-start border-4 border-primary ps-3">
          Contact Us
        </h2>

        <div className="row g-4">

          {/* Contact Info */}
          <div className="col-md-5">
            <div className="contact-info-box">
              <p><i className="bi bi-geo-alt-fill me-2"></i>
                221B Baker Street,<br />
                London, NW1 6XE,<br />
                United Kingdom
              </p>

              <p><i className="bi bi-envelope-fill me-2"></i>
                support@buddytheater.com
              </p>

              <p><i className="bi bi-telephone-fill me-2"></i>
                +44 20 7946 0958
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <form className="contact-form">
              <div className="mb-3">
                <input type="text" className="form-control bg-dark text-white border-secondary"
                  placeholder="Your Name" />
              </div>

              <div className="mb-3">
                <input type="email" className="form-control bg-dark text-white border-secondary"
                  placeholder="Your Email" />
              </div>

              <div className="mb-3">
                <textarea className="form-control bg-dark text-white border-secondary"
                  rows="4"
                  placeholder="Your Message"></textarea>
              </div>

              <button className="btn btn-primary rounded-pill px-4">
                Send Message
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}