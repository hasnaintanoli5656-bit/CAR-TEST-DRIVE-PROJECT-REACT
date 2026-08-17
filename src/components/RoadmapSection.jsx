import React from 'react';
import '../styles/RoadmapSection.css';

export default function RoadmapSection({ phases, onTogglePhase }) {
  return (
    <section className="roadmap-box">
      <div className="roadmap-title">
        <h3>⚡ AURA Production & Delivery Roadmap</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Next-generation hypercar manufacturing milestones for 2026</p>
      </div>

      <div className="roadmap-grid">
        {phases.map((phase) => (
          <div key={phase.id} className="roadmap-card">
            <div>
              <span className="phase-number">{phase.step}</span>
              <h4 className="phase-title">{phase.title}</h4>
              <p className="phase-desc">{phase.description}</p>
            </div>

            <button 
              onClick={() => onTogglePhase(phase.id)}
              className={`status-btn ${phase.isCompleted ? 'active' : ''}`}
            >
              {phase.isCompleted ? '✅ Milestone Complete' : '⏳ Pending Launch'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}