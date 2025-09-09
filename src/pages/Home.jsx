import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import useScrollReveal from "../hooks/useScrollReveal";
import "../index.css";

function Home() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // ✅ Apply scroll animations
  useScrollReveal(".animate-card", "reveal");
  useScrollReveal(".choose-card", "reveal");

  const products = [
    {
      id: 1,
      name: "Tropical Breeze",
      price: 50.0,
      image:
        "https://media.istockphoto.com/id/1278906674/photo/monstera-in-a-pot-isolated-on-white-background-close-up-of-tropical-leaves-or-houseplant-that.jpg?s=612x612&w=0&k=20&c=_s8SHj6gP3oA0zx4jH2SvRJGvcLMnnHwMY_FvANDFiU=",
    },
    {
      id: 2,
      name: "Zen Paradise Dome",
      price: 70.0,
      image:
        "https://jm.com.sg/cdn/shop/files/BirdofParadiseinCeramicPot_b510411e-e036-4f31-8769-0c2f2d898bbc.png?v=1717574811&width=1214",
    },
    {
      id: 3,
      name: "Serenity Succulent",
      price: 40.0,
      image:
        "https://uniflora.ae/cdn/shop/files/Serenity-Succulent-Bowl-1.jpg?v=1754652883&width=1000",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <header
        className="hero position-relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          position: "relative",
          color: "#fff",
        }}
      >
        {/* Overlay */}
        <div
          className="hero-overlay"
          style={{
            background: "rgba(0, 0, 0, 0.45)",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
        ></div>

        {/* Hero Content */}
        <div className="container position-relative hero-content animate-hero">
          <h1 className="display-4 fw-bold mb-3">Bring Nature Into Your Home</h1>
          <p className="lead mb-4">
            Discover our collection of handpicked plants to refresh your space.
          </p>
          <button
            className="btn btn-lg btn-success hero-btn"
            onClick={() => navigate("/products")}
          >
            Shop Now
          </button>
        </div>
      </header>

      {/* Trending Products */}
      <section className="products py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">Trending Products</h2>
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-md-4" key={product.id}>
                <div className="card product-card text-center h-100 animate-card">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="card-img-top"
                  />
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title">{product.name}</h6>
                    <p className="price">${product.price.toFixed(2)}</p>
                    <div className="mt-auto">
                      <button
                        className="btn btn-outline-success btn-sm"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">Why Choose Us</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="choose-card text-center p-4 animate-card">
                <div className="icon mb-3">
                  <i className="fas fa-seedling fa-2x"></i>
                </div>
                <h5>High Quality Plants</h5>
                <p>
                  We provide only the healthiest and most beautiful plants for
                  your home.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="choose-card text-center p-4 animate-card">
                <div className="icon mb-3">
                  <i className="fas fa-shipping-fast fa-2x"></i>
                </div>
                <h5>Fast Delivery</h5>
                <p>
                  Get your plants delivered safely and quickly to your doorstep.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="choose-card text-center p-4 animate-card">
                <div className="icon mb-3">
                  <i className="fas fa-leaf fa-2x"></i>
                </div>
                <h5>Expert Support</h5>
                <p>
                  Our plant experts are ready to help you with care tips and
                  guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sitemap Section */}
      <section className="sitemap-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-4">Site Structure</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-md-2 text-center sitemap-card">
              <h5>Home</h5>
              <ul className="list-unstyled">
                <li>Hero</li>
                <li>Trending Products</li>
                <li>Why Choose Us</li>
              </ul>
            </div>
            <div className="col-md-2 text-center sitemap-card">
              <h5>Products</h5>
              <ul className="list-unstyled">
                <li>Product List</li>
                <li>Filters / Categories</li>
                <li>Search</li>
              </ul>
            </div>
            <div className="col-md-2 text-center sitemap-card">
              <h5>Product Detail</h5>
              <ul className="list-unstyled">
                <li>Images</li>
                <li>Description</li>
                <li>Add to Cart</li>
              </ul>
            </div>
            <div className="col-md-2 text-center sitemap-card">
              <h5>Cart & Checkout</h5>
              <ul className="list-unstyled">
                <li>Cart Page</li>
                <li>Checkout Page</li>
                <li>Payment</li>
              </ul>
            </div>
            <div className="col-md-2 text-center sitemap-card">
              <h5>Other Pages</h5>
              <ul className="list-unstyled">
                <li>About</li>
                <li>Contact</li>
                <li>FAQ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
