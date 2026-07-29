'use client';

import React from 'react';

export default function AboutHero() {
  return (
    <section className="page-hero" style={{ background: 'var(--gradient-hero)' }} aria-label="About header">
      <canvas id="particles-canvas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></canvas>
      <div className="bg-grid" aria-hidden="true"></div>
      <div 
        className="bg-radial" 
        style={{ width: '600px', height: '600px', background: 'radial-gradient(circle,rgba(10,132,255,0.15) 0%,transparent 70%)', bottom: '-100px', right: '-100px' }} 
        aria-hidden="true"
      ></div>
      <div className="page-hero-content">
        <div className="section-label" style={{ margin: '0 auto 1rem', display: 'table' }}>
          <i className="fas fa-users" aria-hidden="true"></i> Our Story
        </div>
        <h1>Built on <span className="gradient-text">Trust,</span><br />Driven by <span className="gradient-text">Results</span></h1>
        <p style={{ marginTop: '1rem', fontSize: '1.1rem' }}>
          WholCure MedHIPPA was founded with one mission: to give healthcare providers the financial peace of mind they deserve, so they can focus on what they do best — caring for patients.
        </p>
      </div>
    </section>
  );
}