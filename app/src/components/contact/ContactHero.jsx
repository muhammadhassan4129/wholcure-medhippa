'use client';

import React from 'react';

export default function ContactHero() {
  return (
    <section className="page-hero" style={{ background: 'var(--gradient-hero)', minHeight: '38vh' }} aria-label="Contact header">
      <canvas id="particles-canvas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></canvas>
      <div className="bg-grid" aria-hidden="true"></div>
      <div className="bg-radial" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(10,132,255,0.15) 0%,transparent 70%)', top: '-80px', left: '-80px' }} aria-hidden="true"></div>
      <div className="page-hero-content">
        <div className="section-label" style={{ margin: '0 auto 1rem', display: 'table' }}>
          <i className="fas fa-envelope" aria-hidden="true"></i> Get In Touch
        </div>
        <h1>Start Your Free<br /><span className="gradient-text">Practice Analysis</span></h1>
        <p style={{ marginTop: '1rem' }}>Tell us about your practice and we'll show you exactly how we can improve your revenue cycle — completely free, no obligation.</p>
      </div>
    </section>
  );
}