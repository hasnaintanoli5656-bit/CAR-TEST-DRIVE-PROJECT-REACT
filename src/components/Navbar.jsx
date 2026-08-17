import React from 'react';
import '../styles/Navbar.css';

export default function Navbar({ testDriveCount, isVipMember, toggleVipStatus }) {
  return (
    <nav className="navbar">
      <div className="container nav-flex">
        <div className="brand-logo">
          <div className="logo-icon">⚡</div>
          <span className="gradient-gold">AURA</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>HYPERCARS</span>
        </div>

        <div className="nav-actions">
          <div className="test-drive-pill">
            🏎️ Bookings: <strong>{testDriveCount} Cars</strong>
          </div>

          <button className="vip-btn" onClick={toggleVipStatus}>
            {isVipMember ? '⭐ VIP Access Unlocked' : 'Unlock VIP Access'}
          </button>
        </div>
      </div>
    </nav>
  );
}