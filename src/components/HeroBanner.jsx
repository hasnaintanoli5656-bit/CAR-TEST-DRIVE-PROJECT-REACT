import React from 'react';
import '../styles/HeroBanner.css';

export default function HeroBanner({ searchTerm, setSearchTerm, availableCarsCount }) {
  return (
    <section className="hero-wrapper">
      <div className="container">
        <div className="hero-tag">
          👑 THE 2026 HYPERCAR SHOWCASE COLLECTION
        </div>

        <h1 className="hero-title">
          Pure Performance. <br />
          <span className="gradient-gold">Zero Compromise.</span>
        </h1>

        <p className="hero-sub">
          Explore {availableCarsCount} elite electric and hybrid hypercars engineered for ultimate speed, luxury, and track dominance.
        </p>

        <div className="search-bar-wrap">
          <input 
            type="text" 
            placeholder="Search by model (e.g. Apex, Chiron, Nevera)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
    </section>
  );
}