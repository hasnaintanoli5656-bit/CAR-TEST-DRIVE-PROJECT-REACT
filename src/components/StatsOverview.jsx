import React from 'react';
import '../styles/StatsOverview.css';

export default function StatsOverview({ totalCars, bookedCount, renderCount, triggerRender }) {
  return (
    <React.Fragment>
      <div className="stats-container">
        <div className="stats-grid">
          <div>
            <div className="stat-val">{totalCars}</div>
            <div className="stat-lbl">Models Available</div>
          </div>
          <div>
            <div className="stat-val" style={{ color: 'var(--accent-cyan)' }}>{bookedCount}</div>
            <div className="stat-lbl">Reserved Drives</div>
          </div>
          <div>
            <div className="stat-val" style={{ color: '#c084fc' }}>{renderCount}</div>
            <div className="stat-lbl">VDOM Render Cycles</div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '16px' }}>
        <button 
          onClick={triggerRender}
          style={{ background: 'none', border: '1px dashed var(--accent-gold)', color: 'var(--accent-gold)', padding: '6px 14px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}
        >
          ⚡ Simulate Virtual DOM Re-render
        </button>
      </div>
    </React.Fragment>
  );
}