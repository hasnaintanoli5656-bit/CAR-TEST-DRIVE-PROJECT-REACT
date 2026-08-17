import React from 'react';
import '../styles/CarCard.css';

export default function CarCard({ id, name, category, price, hp, topSpeed, acceleration, image, isBooked, onToggleBooking }) {
  return (
    <div className="car-card">
      <div>
        <div className="card-img-wrapper">
          <span className="category-tag">{category}</span>
          <img src={image} alt={name} className="card-img" />
        </div>

        <div className="card-body">
          <h3 className="car-name">{name}</h3>
          <div className="car-price">{price}</div>

          <div className="car-specs">
            <div className="spec-item">
              Power
              <strong>{hp} HP</strong>
            </div>
            <div className="spec-item">
              0-100 km/h
              <strong>{acceleration}s</strong>
            </div>
            <div className="spec-item" style={{ gridColumn: 'span 2' }}>
              Top Speed
              <strong>{topSpeed} km/h</strong>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px 20px' }}>
        <button 
          onClick={onToggleBooking}
          className={`drive-btn ${isBooked ? 'btn-booked' : 'btn-available'}`}
        >
          {isBooked ? '✓ Test Drive Reserved' : 'Book Test Drive'}
        </button>
      </div>
    </div>
  );
}