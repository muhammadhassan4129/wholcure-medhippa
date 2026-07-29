import React from 'react';

export default function TechnologyHero() {
  return (
    <section className="page-hero" style={{ background: 'var(--gradient-hero)' }} aria-label="Technology header">
      <canvas id="particles-canvas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></canvas>
      <div className="bg-grid" aria-hidden="true"></div>
      <div 
        className="bg-radial" 
        style={{ 
          width: '500px', 
          height: '500px', 
          background: 'radial-gradient(circle, rgba(0,212,170,0.15) 0%, transparent 70%)', 
          top: '-80px', 
          left: '-80px' 
        }} 
        aria-hidden="true"
      ></div>
      
      <div className="page-hero-content">
        <div className="section-label" style={{ margin: '0 auto 1rem', display: 'table' }}>
          <i className="fas fa-laptop-code" aria-hidden="true"></i> Technology
        </div>
        <h1>Proficient in <span className="gradient-text">15+ Platforms</span></h1>
        <p style={{ marginTop: '1rem', fontSize: '1.1rem' }}>
          We work natively in your existing software stack — EHR, PM, and billing platforms — so you never have to change your workflow to benefit from our expertise.
        </p>
        <div className="trust-row" style={{ marginTop: '1.8rem' }}>
          <div className="trust-badge"><i className="fas fa-plug"></i> Native Integrations</div>
          <div className="trust-badge"><i className="fas fa-database"></i> 15+ Platforms</div>
          <div className="trust-badge"><i className="fas fa-shield-halved"></i> HIPAA Data Secure</div>
        </div>
      </div>
    </section>
  );
}