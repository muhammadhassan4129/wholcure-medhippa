'use client';

import React from 'react';

export default function ContactCta() {
  return (
    <section className="cta-section" aria-label="Final call to action">
      <div className="container">
        <div className="cta-box reveal">
          <div className="bg-radial" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(10,132,255,0.15) 0%,transparent 70%)', top: '-100px', left: '-100px' }} aria-hidden="true"></div>
          <div className="bg-radial" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle,rgba(0,212,170,0.1) 0%,transparent 70%)', bottom: '-80px', right: '-80px', animationDelay: '-3s' }} aria-hidden="true"></div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <div className="trust-badge"><i className="fas fa-shield-halved"></i> HIPAA Secure</div>
            <div className="trust-badge"><i className="fas fa-chart-line"></i> 90% AR Recovery</div>
            <div className="trust-badge"><i className="fas fa-star"></i> 5+ Years Trusted</div>
          </div>

          <h2>Don't Let Revenue Slip Through<br /><span className="gradient-text">The Cracks</span></h2>
          <p style={{ maxWidth: '560px', margin: '1rem auto 2.5rem' }}>Every day without optimized billing is money left on the table. Start your free practice analysis today and see the difference precision billing makes.</p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:info@infotechsolutions.cloud" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '1rem 2.5rem' }}>
              <i className="fas fa-envelope" aria-hidden="true"></i>
              Email Us Now
            </a>
            <a href="tel:+923282296963" className="btn btn-outline">
              <i className="fas fa-phone" aria-hidden="true"></i>
              +92 328 2296963
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}