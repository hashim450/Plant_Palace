import React from "react";

function Footer() {
  return (
    <footer className="text-light py-5">
      <div className="container">
        <div className="row">
          {/* Brand */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-bold text-success">🌱 Plant Palace</h5>
            <p className="small">
              Bringing the beauty of nature into your home with premium plants,
              care tips, and excellent service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#home" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#products" className="text-light text-decoration-none">Products</a></li>
              <li><a href="#cart" className="text-light text-decoration-none">Cart</a></li>
              <li><a href="#feedback" className="text-light text-decoration-none">Feedback</a></li>
              <li><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-4">
            <h5 className="fw-bold">Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-light social-icon"><i className="bi bi-facebook fs-5"></i></a>
              <a href="#" className="text-light social-icon"><i className="bi bi-instagram fs-5"></i></a>
              <a href="#" className="text-light social-icon"><i className="bi bi-twitter fs-5"></i></a>
              <a href="#" className="text-light social-icon"><i className="bi bi-youtube fs-5"></i></a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-4 small text-secondary">
          © {new Date().getFullYear()} Plant Palace. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
