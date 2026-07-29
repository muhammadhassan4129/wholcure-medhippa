import React from "react";

export default function ComplianceCTA() {
  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="container">
        <div className="cta-box reveal">
          <div 
            className="bg-radial" 
            style={{ 
              width: '500px', 
              height: '500px', 
              background: 'radial-gradient(circle, rgba(0,212,170,0.15) 0%, transparent 70%)', 
              top: '-100px', 
              left: '-100px' 
            }} 
            aria-hidden="true"
          ></div>
          
          <div className="section-label" style={{ margin: '0 auto 1.2rem', display: 'table' }}>
            <i className="fas fa-shield-halved" aria-hidden="true"></i> Peace of Mind
          </div>
          
          <h2>
            Billing Compliance You Can<br /><span className="gradient-text">Count On</span>
          </h2>
          
          <p style={{ maxWidth: '540px', margin: '1rem auto 2.5rem' }}>
            Let WholCure MedHIPPA handle your compliance burden while you focus on what matters most — delivering excellent patient care.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/contact" className="btn btn-primary">
              <i className="fas fa-calendar-check" aria-hidden="true"></i>
              Schedule Compliance Review
            </a>
            <a href="/services" className="btn btn-outline">
              <i className="fas fa-layer-group" aria-hidden="true"></i>
              View All Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}