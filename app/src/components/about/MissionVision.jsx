'use client';

import React from 'react';

export default function MissionVision() {
  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, var(--bg-dark), #071428)' }} aria-label="Mission and vision">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label"><i className="fas fa-bullseye" aria-hidden="true"></i> Purpose</div>
          <h2>Our <span className="gradient-text">Mission & Vision</span></h2>
        </div>

        <div className="mission-vision-grid">
          <div className="mv-card mv-card-mission reveal">
            <span className="mv-icon">🎯</span>
            <h3 style={{ marginBottom: '1rem' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              To empower healthcare providers with precision revenue cycle management that eliminates financial barriers, maximizes collections, and restores the focus on patient care. We exist to be the most trusted, transparent, and results-driven medical billing partner in healthcare.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <ul className="feature-list">
                <li><span className="check"><i className="fas fa-check"></i></span> Maximize every dollar owed to your practice</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Maintain 100% HIPAA compliance always</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Deliver transparency in every interaction</li>
              </ul>
            </div>
          </div>

          <div className="mv-card mv-card-vision reveal reveal-delay-1">
            <span className="mv-icon">🌟</span>
            <h3 style={{ marginBottom: '1rem' }}>Our Vision</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              To be the global leader in healthcare revenue optimization — where technology, compliance, and human expertise converge to deliver financial results that transform medical practices. We envision a future where no healthcare provider loses revenue to billing inefficiency.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <ul className="feature-list">
                <li><span className="check"><i className="fas fa-check"></i></span> Solutions That Grow Your World</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Technology-driven revenue optimization</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Long-term practice financial health</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}