import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../index.css";
import Logo from "../Images/logo.png";

function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Always "scrolled"
  const navbarClass = "navbar navbar-expand-lg fixed-top transition-navbar solid-nav shadow-nav slide-down";
  const logoClass = "logo-img transition-logo"; // properly sized
  const linkClass = "nav-link transition-link link-scrolled";

  return (
    <nav className={navbarClass}>
      <div className="container d-flex align-items-center justify-content-between">
        {/* Logo only */}
        <Link className="navbar-brand" to="/">
          <img src={Logo} alt="Plant Palace Logo" className={logoClass} />
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto text-center">
            <li className="nav-item mx-2">
              <Link className={linkClass} to="/">Home</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className={linkClass} to="/products">Products</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className={linkClass} to="/cart">Cart</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className={linkClass} to="/feedback">Feedback</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className={linkClass} to="/contact">Contact</Link>
            </li>
          </ul>

          <div className="ms-lg-3">
            <Link to="/cart" className="nav-link position-relative">
              <i className="bi bi-cart fs-5"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge bg-danger">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
