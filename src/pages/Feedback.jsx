import React, { useState, useEffect } from "react";
import "../index.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Apply gray background like Products
  useEffect(() => {
    document.body.style.backgroundColor = "#f8f9fa"; // Bootstrap gray
    return () => {
      document.body.style.backgroundColor = ""; // reset when leaving
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRating = (value) => {
    setFormData((prev) => ({ ...prev, rating: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", rating: 5, message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1200);
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5 py-5">
        <h2 className="fw-bold text-success display-5">We Value Your Feedback!</h2>
        <p className="text-muted fs-5">
          Share your thoughts and suggestions about our website.
        </p>
      </div>

      {/* Feedback Form */}
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="feedback-card p-4 shadow-lg rounded-4 bg-white">
            <form onSubmit={handleSubmit} className="row g-3">
              {/* Name & Email */}
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    id="name"
                    placeholder="Your Name"
                    required
                  />
                  <label htmlFor="name">Name</label>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    id="email"
                    placeholder="Your Email"
                    required
                  />
                  <label htmlFor="email">Email</label>
                </div>
              </div>

              {/* Rating */}
              <div className="col-12">
                <label className="form-label fw-semibold">Rating</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star ${formData.rating >= star ? "filled" : ""}`}
                      onClick={() => handleRating(star)}
                    >
                      {["😡", "😞", "😐", "🙂", "😄"][star - 1]}
                    </span>
                  ))}
                  <span className="ms-2 text-muted">({formData.rating})</span>
                </div>
              </div>

              {/* Message */}
              <div className="col-12">
                <div className="form-floating">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    id="message"
                    placeholder="Your Feedback"
                    rows="5"
                    required
                  ></textarea>
                  <label htmlFor="message">Message</label>
                </div>
              </div>

              {/* Submit */}
              <div className="col-12">
                <button
                  type="submit"
                  className="btn btn-success w-100"
                  disabled={submitting}
                >
                  {submitting && (
                    <span className="spinner-border spinner-border-sm me-2"></span>
                  )}
                  {submitting ? "Submitting..." : "Submit Feedback"}
                </button>
              </div>
            </form>

            {/* Success Animation */}
            {submitted && (
              <div className="mt-3 text-center">
                <div className="alert alert-success fade-in">
                  Thank you for your feedback! 🎉
                </div>
                {[...Array(25)].map((_, i) => (
                  <span key={i} className="confetti">
                    🎊
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
