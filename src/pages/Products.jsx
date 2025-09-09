import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import plantData from "../data/plants.json";
import "../index.css";

const categories = ["All (Categories)", "Indoor", "Outdoor", "Succulents", "Flowering"];
const lightOptions = ["All (Light)", "Indirect Light", "Bright Indirect", "Full Sun", "Low/Medium"];
const waterOptions = [
  "All (Water)",
  "Water Weekly",
  "Water Every 2-3 weeks",
  "Water Every 3 weeks",
  "Water Every 2 days",
];

function Products() {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All (Categories)");
  const [sortOption, setSortOption] = useState("default");
  const [lightFilter, setLightFilter] = useState("All (Light)");
  const [waterFilter, setWaterFilter] = useState("All (Water)");
  const [modalPlant, setModalPlant] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const openModal = (plant) => {
    setModalPlant(plant);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setModalPlant(null), 300);
  };

  // Filter & search
  const filteredPlants = plantData
    .filter((p) => {
      if (selectedCategory === "All (Categories)") return true;
      if (selectedCategory === "Succulents") return p.category.toLowerCase() === "succulent";
      return p.category.toLowerCase() === selectedCategory.toLowerCase();
    })
    .filter((p) => p.name?.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((p) => lightFilter === "All (Light)" || p.light?.toLowerCase().includes(lightFilter.toLowerCase()))
    .filter(
      (p) =>
        waterFilter === "All (Water)" ||
        p.watering?.toLowerCase().includes(waterFilter.toLowerCase().replace("water ", ""))
    );

  // Sort
  const sortedPlants = [...filteredPlants].sort((a, b) => {
    if (sortOption === "price-low") return a.price - b.price;
    if (sortOption === "price-high") return b.price - a.price;
    if (sortOption === "alphabetical") return a.name.localeCompare(b.name);
    if (sortOption === "popularity") return (b.popularity || 0) - (a.popularity || 0);
    return 0;
  });

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5 py-5">
        <h1 className="fw-bold text-success display-4">Seasonal Picks</h1>
        <p className="text-muted fs-5">Curated collections for every season and occasion.</p>
      </div>


      {/* Search, Sort, Filters */}
      <div className="row mb-4 g-2">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search plants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="default">Sort by</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" value={lightFilter} onChange={(e) => setLightFilter(e.target.value)}>
            {lightOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" value={waterFilter} onChange={(e) => setWaterFilter(e.target.value)}>
            {waterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Plant Cards */}
      <div className="row g-4">
        {sortedPlants.length === 0 ? (
          <div className="col-12 text-center text-muted">No plants found.</div>
        ) : (
          sortedPlants.map((plant, index) => (
            <div className="col-md-4 col-sm-6" key={plant.id}>
              <div
                className="card product-card text-center h-100 animate-card"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  boxShadow: "0 4px 12px rgba(0, 128, 0, 0.15)",
                }}
              >
                <img src={plant.image} alt={plant.name} className="card-img-top" />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{plant.name}</h5>
                  <p className="card-category">{plant.category}</p>
                  <p className="price">${plant.price.toFixed(2)}</p>

                  {/* Buttons */}
                  <div className="d-flex gap-2 mt-auto">
                    <button className="btn btn-outline-success flex-fill" onClick={() => addToCart(plant)}>
                      Add to Cart
                    </button>
                    <button className="btn btn-success flex-fill" onClick={() => openModal(plant)}>
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {modalPlant && (
        <div className={`custom-modal ${showModal ? "show" : ""}`}>
          <div className="custom-modal-content p-4 p-md-5">
            <div className="modal-body d-flex flex-column flex-md-row gap-4">
              {/* Image */}
              <div className="modal-image flex-shrink-0 text-center">
                <img src={modalPlant.image} alt={modalPlant.name} className="img-fluid rounded shadow" />
              </div>

              {/* Details */}
              <div className="modal-details flex-grow-1 d-flex flex-column justify-content-between">
                <div>
                  <h3 className="mb-1">{modalPlant.name}</h3>
                  <h5 className="text-muted mb-3 fst-italic">{modalPlant.scientificName}</h5>
                  <p>🏷️ <strong>Category:</strong> {modalPlant.category}</p>
                  <p>🌍 <strong>Origin:</strong> {modalPlant.origin}</p>
                  <p>💧 <strong>Water</strong> {modalPlant.watering}</p>
                  <p>🌞 <strong>Light:</strong> {modalPlant.light}</p>
                  <p>🌡️ <strong>Temperature:</strong> {modalPlant.temperature || "Moderate"}</p>
                  <p>📏 <strong>Size:</strong> {modalPlant.size || "Varies"}</p>
                  <p>📝 <strong>Care Tips:</strong> {modalPlant.care}</p>
                </div>

                <div className="mt-3 d-flex gap-2">
                  <button
                    className="btn btn-outline-success flex-fill"
                    onClick={() => {
                      addToCart(modalPlant);
                      closeModal();
                    }}
                  >
                    Add to Cart
                  </button>
                  <button className="btn btn-secondary flex-fill" onClick={closeModal}>
                    Close
                  </button>
                </div>

                <p className="fw-bold text-success fs-5 mt-3">${modalPlant.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
