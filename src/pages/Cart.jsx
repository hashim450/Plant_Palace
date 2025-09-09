import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../index.css"; // Make sure CSS is imported

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getTotal,
    checkout,
  } = useCart();

  const navigate = useNavigate();
  const [removingItems, setRemovingItems] = useState({});
  const [highlightTotal, setHighlightTotal] = useState(false);
  const [bounceCard, setBounceCard] = useState(false);

  // Animate total and checkout card when cart changes
  useEffect(() => {
    setHighlightTotal(true);
    setBounceCard(true);
    const timer = setTimeout(() => {
      setHighlightTotal(false);
      setBounceCard(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [cart]);

  // Handle item removal with animation
  const handleRemove = (id) => {
    setRemovingItems((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      removeFromCart(id);
      setRemovingItems((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 300);
  };

  // Empty cart view
  if (cart.length === 0) {
    return (
      <div className="main-content">
        {/* Header */}
        <div className="text-center mb-5 py-5 cart-header">
          <h1 className="fw-bold display-4">Your Cart is Blooming</h1>
          <p className="fs-5">Take these plants from basket to doorstep.</p>
        </div>

        <div className="cart-empty">
          <h2 className="mb-4">Your cart is empty</h2>
          <p className="text-muted">Add some products to your cart to get started!</p>
          <button
            className="btn btn-outline-primary mt-3"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      {/* Header */}
      <div className="text-center mb-5 py-5 cart-header">
        <h1 className="fw-bold display-4">🛒 Your Shopping Cart</h1>
        <p className="fs-5">Review your items before checkout</p>
      </div>

      <div className="container py-5">
        {/* Cart Items */}
        <div className="row g-4">
          {cart.map((item) => (
            <div
              className={`col-12 cart-item ${
                removingItems[item.id] ? "animate-slide-out" : "animate-slide-in"
              }`}
              key={item.id}
            >
              <div className="card cart-card shadow-sm border-0">
                <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-center">
                  {/* Product Info */}
                  <div className="d-flex align-items-center mb-3 mb-md-0">
                    <img
                      src={item.image || "https://via.placeholder.com/80"}
                      alt={item.name}
                      className="img-fluid rounded me-3 cart-img"
                    />
                    <div>
                      <h5 className="card-title mb-1">{item.name}</h5>
                      <p className="text-muted mb-1">${item.price.toFixed(2)}</p>
                      <span className="badge bg-primary quantity-badge animate-badge">
                        {item.quantity} pcs
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="d-flex align-items-center mb-3 mb-md-0">
                    <button
                      className="btn btn-quantity me-2"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>
                    <span className="mx-2 fw-bold animate-quantity">{item.quantity}</span>
                    <button
                      className="btn btn-quantity ms-2"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="mb-3 mb-md-0 fw-bold text-success animate-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove Button */}
                  <button
                    className="btn btn-remove btn-sm"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Checkout Card */}
        <div
          className={`card checkout-card shadow-sm border-0 mt-5 ${
            bounceCard ? "bounce-card" : ""
          }`}
        >
          <div className="card-body">
            <h3 className="card-title mb-4 text-center">Order Summary</h3>

            {/* Remove All Button */}
            <div className="d-flex justify-content-end mb-3">
              <button className="btn btn-danger btn-sm" onClick={clearCart}>
                Remove All
              </button>
            </div>

            {/* Product Summary */}
            <div className="checkout-products mb-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between align-items-center mb-3 p-2 product-item"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.image || "https://via.placeholder.com/60"}
                      alt={item.name}
                      className="img-fluid rounded me-3"
                      style={{ width: "60px", height: "60px", objectFit: "cover" }}
                    />
                    <div>
                      <h6 className="mb-1">{item.name}</h6>
                      <small className="text-muted">{item.quantity} pcs</small>
                    </div>
                  </div>
                  <div className="fw-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div
              className={`d-flex justify-content-between align-items-center mb-4 total-section p-3 rounded ${
                highlightTotal ? "highlight-total" : ""
              }`}
            >
              <h5>Total:</h5>
              <h5 className="text-success">${getTotal().toFixed(2)}</h5>
            </div>

            {/* Description */}
            <p className="text-muted text-center mb-4">
              You are about to purchase {cart.length}{" "}
              {cart.length > 1 ? "items" : "item"} from our store. Make sure
              your details are correct before checkout.
            </p>

            {/* Actions */}
            <div className="d-flex justify-content-between">
              <button
                className="btn btn-outline-primary btn-lg"
                onClick={() => navigate("/products")}
              >
                Continue Shopping
              </button>
              <button className="btn btn-success btn-lg" onClick={checkout}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
