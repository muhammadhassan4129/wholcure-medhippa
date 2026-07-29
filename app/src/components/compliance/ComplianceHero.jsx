import React from "react";

export default function ComplianceHero() {
  return (
    <section 
      className="page-hero" 
      style={{ background: 'var(--gradient-hero)', position: 'relative' }} 
      aria-label="Compliance header"
    >
      <canvas id="particles-canvas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></canvas>
      <div className="bg-grid" aria-hidden="true"></div>
      <div 
        className="bg-radial" 
        style={{ 
          width: '600px', 
          height: '600px', 
          background: 'radial-gradient(circle, rgba(0,212,170,0.12) 0%, transparent 70%)', 
          top: '-50px', 
          left: '50%', 
          transform: 'translateX(-50%)' 
        }} 
        aria-hidden="true"
      ></div>

      <div className="page-hero-content">
        <div className="compliance-hero-badge">
          <div className="compliance-shield" aria-hidden="true">🔒</div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>100% HIPAA & HITECH Compliant</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Your patient data is protected at every level</div>
          </div>
        </div>
        <h1>
          <span className="gradient-text">Security & Compliance</span><br />
          You Can Trust
        </h1>
        <p style={{ marginTop: '1rem', fontSize: '1.1rem' }}>
          WholCure MedHIPPA maintains the highest standards of data security, regulatory compliance, and billing integrity — giving your practice complete peace of mind.
        </p>
      </div>
    </section>
  );
}