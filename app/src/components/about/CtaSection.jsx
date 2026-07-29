'use client';

import React from 'react';
import Link from 'next/link';

export default function CtaSection() {
  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="container">
        <div className="cta-box reveal">
          <div 
            className="bg-radial" 
            style={{ width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(10,132,255,0.15) 0%,transparent 70%)', top: '-100px', right: '-100px' }} 
            aria-hidden="true"
          ></div>
          <div className="section-label" style={{ margin: '0 auto 1.2rem', display: 'table' }}>
            <i className="fas fa-handshake" aria-hidden="true"></i> Partner With Us
          </div>
          <h2>Ready to Join Our<br /><span className="gradient-text">Success Stories?</span></h2>
          <p style={{ maxWidth: '520px', margin: '1rem auto 2.5rem' }}>
            Let's talk about how WholCure MedHIPPA can transform your practice's revenue cycle. First consultation is always free.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary">
              <i className="fas fa-calendar-check" aria-hidden="true"></i> Book Free Consultation
            </Link>
            <Link href="/services" className="btn btn-outline">
              <i className="fas fa-layer-group" aria-hidden="true"></i> View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}