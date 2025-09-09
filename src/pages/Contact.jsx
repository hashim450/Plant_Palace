import React, { useState } from "react";
import { motion } from "framer-motion";
import "../index.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1200);
  };

  return (
    <div className="container py-5">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center mb-5 py-5"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="fw-bold text-success display-5">Contact Us</h2>
          <p className="text-muted fs-5">
            Reach out to the creators of Plant Palace 
          </p>
        </motion.div>

        {/* Map */}
        <motion.div
          className="row justify-content-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="col-lg-8">
            <div className="shadow-lg rounded-4 overflow-hidden bg-white">
              <iframe
                title="Plant Palace Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.310172823015!2d67.05931007504108!3d24.9159817582286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f8b918f4f97%3A0x8b3e9c872cb99b7e!2sAptech%20North%20Nazimabad%2C%20Karachi!5e0!3m2!1sen!2s!4v1693600000000!5m2!1sen!2s"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="row justify-content-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="col-lg-8">
            <div className="p-4 shadow-lg rounded-4 bg-white">
              <div className="mb-4 text-center">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contact@plantpalace.com" className="text-success">
                    contact@plantpalace.com
                  </a>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="row g-3">
                {/* Name */}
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

                {/* Email */}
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

                {/* Subject */}
                <div className="col-12">
                  <div className="form-floating">
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-control"
                      id="subject"
                      placeholder="Subject"
                      required
                    />
                    <label htmlFor="subject">Subject</label>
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
                      placeholder="Your Message"
                      rows="5"
                      required
                      style={{ minHeight: "120px" }}
                    ></textarea>
                    <label htmlFor="message">Message</label>
                  </div>
                </div>

                {/* Submit */}
                <div className="col-12">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0px 8px 20px rgba(0, 128, 0, 0.3)",
                    }}
                    type="submit"
                    className="btn btn-success w-100 fw-semibold"
                    disabled={submitting}
                  >
                    {submitting && (
                      <span className="spinner-border spinner-border-sm me-2"></span>
                    )}
                    {submitting ? "Sending..." : "Send Message"}
                  </motion.button>
                </div>
              </form>

              {/* Success Animation */}
              {submitted && (
                <motion.div
                  className="mt-3 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="alert alert-success fade-in">
                    Your message has been sent! 🎉
                  </div>
                  {[...Array(20)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="confetti"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      🎊
                    </motion.span>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
